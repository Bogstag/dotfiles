# codex-code-mode-host

## Help

```sh
Usage: codex-code-mode-host [OPTIONS]

Options:
      --listen <URL>               gRPC endpoint: `grpc+stdio://` (aliases `stdio` and `stdio://`) or `grpc://IP:PORT`
                                    [default: grpc+stdio://]
      --otel-trace-listen <URL>    Optional WebSocket endpoint that streams only raw OTLP trace batches
      --otel-trace-exporter <URL>  Optional OTLP/HTTP JSON trace exporter endpoint, analogous to
                                    `otel.trace_exporter` in app-server configuration
  -h, --help                       Print help
```
