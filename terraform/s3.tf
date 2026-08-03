locals {
  frontend_src = "${path.module}/../frontend"

  frontend_source_files = fileset(local.frontend_src, "src/**")
  frontend_source_hash  = sha256(join("", [for f in local.frontend_source_files : filesha256("${local.frontend_src}/${f}")]))
}

resource "aws_s3_bucket" "frontend" {
  bucket        = "${var.project_name}-frontend-${random_id.suffix.hex}"
  force_destroy = true
}

resource "aws_s3_bucket_website_configuration" "frontend" {
  bucket = aws_s3_bucket.frontend.id

  index_document {
    suffix = "index.html"
  }

  # SPA fallback: unknown paths (e.g. /services from a direct link) serve
  # index.html so React Router can handle client-side routing.
  error_document {
    key = "index.html"
  }
}

resource "aws_s3_bucket_public_access_block" "frontend" {
  bucket = aws_s3_bucket.frontend.id

  block_public_acls       = false
  block_public_policy     = false
  ignore_public_acls      = false
  restrict_public_buckets = false
}

resource "aws_s3_bucket_policy" "frontend" {
  bucket     = aws_s3_bucket.frontend.id
  depends_on = [aws_s3_bucket_public_access_block.frontend]

  policy = jsonencode({
    Version = "2012-10-17"
    Statement = [{
      Sid       = "PublicReadGetObject"
      Effect    = "Allow"
      Principal = "*"
      Action    = "s3:GetObject"
      Resource  = "${aws_s3_bucket.frontend.arn}/*"
    }]
  })
}

resource "null_resource" "build_frontend" {
  depends_on = [aws_apigatewayv2_stage.default]

  triggers = {
    source_hash = local.frontend_source_hash
    api_url     = aws_apigatewayv2_stage.default.invoke_url
  }

  provisioner "local-exec" {
    interpreter = ["PowerShell", "-Command"]
    command     = <<-EOT
      $env:Path += ";C:\Program Files\nodejs"
      Set-Location "${local.frontend_src}"
      $env:VITE_API_BASE_URL = "${aws_apigatewayv2_stage.default.invoke_url}"
      npm install
      npm run build
    EOT
  }
}

resource "null_resource" "sync_frontend" {
  depends_on = [null_resource.build_frontend, aws_s3_bucket_policy.frontend]

  triggers = {
    source_hash = local.frontend_source_hash
    bucket      = aws_s3_bucket.frontend.bucket
  }

  provisioner "local-exec" {
    interpreter = ["PowerShell", "-Command"]
    command     = <<-EOT
      $env:Path += ";C:\Program Files\Amazon\AWSCLIV2"
      aws s3 sync "${local.frontend_src}/dist" "s3://${aws_s3_bucket.frontend.bucket}" --delete
    EOT
  }
}
