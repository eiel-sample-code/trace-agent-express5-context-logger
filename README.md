# これは何

expresを5にアップデートしたらCloud Loggingに送っているlogからトレースIDが消えていた。
原因が @google-cloud/trace-agent にありそうなことがわかったため、この仮説を検証するためのリポジトリです。

# 利用方法

実験するための Google Cloud の Projectを用意して

```
gcloud auth application-default set-quota-project [プロジェクト名]
```

とした上で

```
npm intsall
node index.cjs
```

をするとサーバーが起動するので、あとは https://localhost:3000 にアクセスします。
