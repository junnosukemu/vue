# 第15回レポート フロントエンド

Express APIから取得したMongoDBのデータを、Vue 3で一覧表示する画面です。講義資料の完成例に合わせて、`Name`、`mail`、`tel` の3項目をテーブルにしています。

## このリポジトリの役割

- Vueの画面と表示状態は `index.html` と `app.js` に置いています。
- APIの接続先は `config.js` だけで変更できます。
- MongoDBへ接続するAPIは [junnosukemu/express](https://github.com/junnosukemu/express) に分けています。

`config.js` の接続先が空の場合は、画面を開いたホストのポート `30000` を自動的に使います。フロントエンドとバックエンドを別ホストに置く場合だけ、`apiBaseUrl` を設定してください。

## 画面例

![連絡先一覧の動作画面](docs/app-screen.png)

## ローカルでの確認

先にバックエンドを起動し、このディレクトリをHTTPサーバで公開します。

```bash
python3 -m http.server 8080
```

ブラウザで `http://localhost:8080` を開きます。MongoDBの値を変更して「再読み込み」を押すと、APIから最新データを取得します。

## サーバへの配置

静的ファイルだけで動作するため、実習サーバの公開ディレクトリへこのリポジトリの内容を配置できます。配置後はブラウザの開発者ツールで、`/notes_from_b` のレスポンスとCORSエラーの有無を確認してください。
