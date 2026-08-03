output "api_url" {
  value = aws_apigatewayv2_stage.default.invoke_url
}

output "frontend_url" {
  value = "http://${aws_s3_bucket_website_configuration.frontend.website_endpoint}"
}
