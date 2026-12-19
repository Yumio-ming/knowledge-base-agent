# Nestjs 网关，express 作为grpc服务

使用 `connectrpc` 作为 grpc 连接器，不使用 `nestjs` 提供的 微服务包

## 安装依赖

### nestjs 网关服务

```shell
pnpm add @connectrpc/connect @connectrpc/connect-node
```

### Auth Service

```shell
pnpm add @bufbuild/buf @bufbuild/protobuf @bufbuild/protoc-gen-es @connectrpc/connect @connectrpc/protoc-gen-connect-es @connectrpc/validate
```

## grpc server

写好 proto 后 使用 `@bufbuild/protoc-gen-es` 生成对应的 ts 类型文件，这里采用 `monorepo` 的结构 所以 `buf.gen.yaml`如下

```yaml
version: v2
clean: true
inputs:
  - directory: ../proto # proto 文件位置
plugins:
  - local: protoc-gen-es
    out: ../../packages/grpc-gen/src # 生成的文件目录位置
    # Also generate any imported dependencies
    include_imports: true
    # You will need to adapt these plugin options to your environment:
    # https://protobufes.com/reference/environments/
    opt:
      - target=ts
      - import_extension=js
```