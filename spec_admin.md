# NIKKE 関連3システム 管理者向け仕様書

## 概要

本書は，サービスを立ち上げ，運用する人に向けた仕様書である．
NIKKE に関する次の3つのシステムを，1つのサーバで動かす．本システムのプログラムは `app5.js` で，画面のテンプレートは `views/`，登録フォームは `public/` にある．

## システム一覧

システム名 | URL 
-|-
NIKKE キャラクター紹介システム | `http://localhost:8080/nikke/characters`
NIKKE BGM一覧システム | `http://localhost:8080/nikke/bgm`
NIKKE 限定イベントストーリー管理システム | `http://localhost:8080/nikke/events` 


## 動作環境

- Node.js:v26.12.1 で動作を確認した．
- 使用するパッケージ:Express，EJS
- 待ち受けるポート番号:8080

## ファイル構成

```
.
├── app5.js          3システムのプログラム
├── package.json     必要なパッケージと起動コマンドの定義
├── views/           画面のテンプレート(EJS)
│   ├── nikke_characters.ejs, nikke_characters_detail.ejs, nikke_characters_edit.ejs
│   ├── nikke_bgm.ejs, nikke_bgm_detail.ejs, nikke_bgm_edit.ejs
│   └── nikke_events.ejs, nikke_events_detail.ejs, nikke_events_edit.ejs
└── public/          新規登録フォーム(静的HTML)
    ├── nikke_characters_new.html
    ├── nikke_bgm_new.html
    └── nikke_events_new.html
```


## インストール方法

1. リポジトリを取得する(GitHubのURLは「ソースコード」の節に記載)．
2. リポジトリのフォルダでターミナルを開き，次のコマンドを実行して，必要なパッケージをインストールする．

    ```
    npm install
    ```


## 起動と終了

### 起動方法

リポジトリのフォルダで，次のどちらかを実行する．

```
npm start
```

```
node app5.js
```

起動に成功すると，ターミナルに `Example app listening on port 8080!` と表示される．

プログラム(`app5.js`)を書き換えたときは，終了してから起動し直す必要がある．画面のテンプレート(`views/` の中)を書き換えた場合は，起動し直さなくても反映される．

### 終了方法

ターミナルで `Ctrl + C` を押す．

### 起動できない場合

- `EADDRINUSE` というエラーが出る場合は，ポート番号 8080 を，別のプログラムが使っている．そのプログラムを止めるか，`app5.js` の最後にある `app.listen(8080, ...)` の番号を変更する．
- `Cannot find module` というエラーが出る場合は，`npm install` を実行していない．

## 動作確認

起動後，ブラウザで次のURLを開き，一覧が表示されることを確認する．

URL | 表示されるもの
-|-
`http://localhost:8080/nikke/characters` | キャラクターの一覧
`http://localhost:8080/nikke/bgm` | BGMの一覧
`http://localhost:8080/nikke/events` | 限定イベントの一覧

## データの扱い

## 分かっている不具合

## ソースコード

- GitHubのリポジトリ:【URLを入れる】
- 対象のファイル:`app5.js`，`package.json`，`views/` と `public/` の中の `nikke_` で始まるファイル