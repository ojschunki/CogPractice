locals {
  backend_src   = "${path.module}/.."
  build_dir     = "${path.module}/build"
  lambda_source_files = setunion(
    fileset(local.backend_src, "*.py"),
    fileset(local.backend_src, "requirements.txt"),
    fileset(local.backend_src, "models/**"),
    fileset(local.backend_src, "controllers/**"),
    fileset(local.backend_src, "services/**"),
    fileset(local.backend_src, "repos/**"),
  )
  lambda_source_hash = sha256(join("", [for f in local.lambda_source_files : filesha256("${local.backend_src}/${f}")]))
}

resource "null_resource" "build_backend" {
  triggers = {
    source_hash = local.lambda_source_hash
  }

  provisioner "local-exec" {
    interpreter = ["PowerShell", "-Command"]
    command     = <<-EOT
      $env:Path += ";C:\Program Files\Amazon\AWSCLIV2"
      Remove-Item -Recurse -Force "${local.build_dir}" -ErrorAction SilentlyContinue
      New-Item -ItemType Directory -Path "${local.build_dir}" | Out-Null
      pip install -r "${local.backend_src}/requirements.txt" --target "${local.build_dir}" --platform manylinux2014_x86_64 --implementation cp --python-version 3.11 --only-binary=:all: --upgrade
      Copy-Item "${local.backend_src}/app.py", "${local.backend_src}/auth.py", "${local.backend_src}/db.py", "${local.backend_src}/lambda_handler.py" "${local.build_dir}/"
      Copy-Item -Recurse "${local.backend_src}/models" "${local.build_dir}/models"
      Copy-Item -Recurse "${local.backend_src}/controllers" "${local.build_dir}/controllers"
      Copy-Item -Recurse "${local.backend_src}/services" "${local.build_dir}/services"
      Copy-Item -Recurse "${local.backend_src}/repos" "${local.build_dir}/repos"
      Get-ChildItem -Recurse -Include "__pycache__" -Directory "${local.build_dir}" | Remove-Item -Recurse -Force -ErrorAction SilentlyContinue
    EOT
  }
}

data "archive_file" "lambda_zip" {
  type        = "zip"
  source_dir  = local.build_dir
  output_path = "${path.module}/lambda.zip"
  depends_on  = [null_resource.build_backend]
}

resource "aws_lambda_function" "backend" {
  function_name    = "${var.project_name}-backend"
  filename         = data.archive_file.lambda_zip.output_path
  source_code_hash = data.archive_file.lambda_zip.output_base64sha256
  handler          = "lambda_handler.handler"
  runtime          = "python3.11"
  role             = var.lambda_role_arn
  timeout          = 15
  memory_size      = 256

  environment {
    variables = {
      MONGODB_URI     = var.mongodb_uri
      MONGODB_DB_NAME = var.mongodb_db_name
      JWT_SECRET_KEY  = var.jwt_secret_key
    }
  }
}

resource "aws_apigatewayv2_api" "http_api" {
  name          = "${var.project_name}-api"
  protocol_type = "HTTP"

  cors_configuration {
    allow_origins = ["*"]
    allow_methods = ["*"]
    allow_headers = ["*"]
  }
}

resource "aws_apigatewayv2_integration" "lambda" {
  api_id                 = aws_apigatewayv2_api.http_api.id
  integration_type       = "AWS_PROXY"
  integration_uri        = aws_lambda_function.backend.invoke_arn
  payload_format_version = "2.0"
}

resource "aws_apigatewayv2_route" "default" {
  api_id    = aws_apigatewayv2_api.http_api.id
  route_key = "$default"
  target    = "integrations/${aws_apigatewayv2_integration.lambda.id}"
}

resource "aws_apigatewayv2_stage" "default" {
  api_id      = aws_apigatewayv2_api.http_api.id
  name        = "$default"
  auto_deploy = true
}

resource "aws_lambda_permission" "apigw" {
  statement_id  = "AllowAPIGatewayInvoke"
  action        = "lambda:InvokeFunction"
  function_name = aws_lambda_function.backend.function_name
  principal     = "apigateway.amazonaws.com"
  source_arn    = "${aws_apigatewayv2_api.http_api.execution_arn}/*/*"
}
