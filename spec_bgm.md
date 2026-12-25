# NIKKE BGM一覧システム 開発者向け仕様書

## 概要

本書は，NIKKE BGM一覧システムの開発者向け仕様書である．BGMの一覧表示，詳細表示，追加，更新，削除を，統一したURLとHTTPメソッドで提供する．
データは変数 `bgm` に保持する．

## データ構造

データは配列 `bgm` に保持し，1要素が1曲のBGMを表す．
データ構造の詳細は以下の表に示す．

項目名 | 型 | 内容 | 例 
-|-|-|-
name | 文字列 | 曲名 | Call my name, Again
scene | 文字列 | 流れる場面 | 限定イベント「MARIA-n」中
composer | 文字列 | 作編曲者 | Cosmograph
vocal | 文字列 | 歌の有無(あり/なし) | あり
addeddate | 文字列 | 実装された時期(年月) | 2026-11

## ページ遷移

### 遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: 曲名からリンク
    詳細表示 --> 編集画面: 編集ボタン
    編集画面 --> 更新処理: 更新ボタン
    更新処理 --> 詳細表示
    一覧表示 --> 新規登録画面: 追加ボタン
    新規登録画面 --> 新規登録処理: 登録ボタン
    新規登録処理 --> 一覧表示
    詳細表示 --> 削除処理: 削除ボタン
    削除処理 --> 一覧表示
```

「更新処理」「新規登録処理」「削除処理」は，画面を持たない処理である．処理が終わると，自動で別のページへ移動する．

### リソース名と機能の一覧

リソース名は `/nikke/bgm` を基本にしている．
 
機能 | メソッド | リソース名 | 処理後に表示するもの
-|-|-|-
一覧表示 | GET | `/nikke/bgm` | 一覧ページ([nikke_bgm.ejs](views/nikke_bgm.ejs))
新規登録フォーム | GET | `/nikke/bgm/create` | 登録フォーム([public/nikke_bgm_new.html](public/nikke_bgm_new.html))へ移動
新規登録処理 | POST | `/nikke/bgm` | 一覧へ移動
詳細表示 | GET | `/nikke/bgm/:number` | 詳細ページ([nikke_bgm_detail.ejs](views/nikke_bgm_detail.ejs))
編集フォーム | GET | `/nikke/bgm/edit/:number` | 編集ページ([nikke_bgm_edit.ejs](views/nikke_bgm_edit.ejs))
更新処理 | POST | `/nikke/bgm/update/:number` | 詳細ページ([nikke_bgm_detail.ejs](views/nikke_bgm_detail.ejs))へ移動
削除処理 | GET | `/nikke/bgm/delete/:number` | 一覧へ移動

### 追加・更新・削除後に表示する内容

- 追加後:一覧ページ．追加したBGMは一覧の末尾に表示される．
- 更新後:詳細ページ．更新した内容がすぐ確認できる．
- 削除後:一覧ページ．削除したBGMが一覧から消える．

## リソース名ごとの機能の詳細

### 一覧表示 `GET /nikke/bgm`
- 入力:なし
- 処理:配列 `bgm` の全要素を取り出す
- 出力:`nikke_bgm.ejs` に `data`(配列)を渡して表示する
- 一覧に表示する項目:曲名，流れる場面，歌の有無
 
### 新規登録フォーム `GET /nikke/bgm/create`
- 入力:なし
- 処理:登録フォーム(静的HTML)へリダイレクトする
- 出力:`public/nikke_bgm_new.html`
- フォームの項目:name, scene, composer, vocal, addeddate
- 送信先:`POST /nikke/bgm`
 
### 新規登録処理 `POST /nikke/bgm`
- 入力:フォームの値(`req.body`)に，name, scene, composer, vocal, addeddate
- 処理:フォームの値から1件分のデータを作り，配列の末尾に追加する
- 出力:`/nikke/bgm`(一覧)へリダイレクトする
 
### 詳細表示 `GET /nikke/bgm/:number`
- 入力:パスパラメータ `number`(配列の添字)
- 処理:`bgm[number]` を取り出す
- 出力:`nikke_bgm_detail.ejs` に `number` と `data` を渡して表示する
 
### 編集フォーム `GET /nikke/bgm/edit/:number`
- 入力:パスパラメータ `number`
- 処理:`bgm[number]` を取り出す
- 出力:`nikke_bgm_edit.ejs` に `number` と `data` を渡し，現在の値を入れたフォームを表示する
 
### 更新処理 `POST /nikke/bgm/update/:number`
- 入力:パスパラメータ `number`，フォームの値(`req.body`)
- 処理:`bgm[number]` の各項目を，フォームの値で上書きする
- 出力:`/nikke/bgm/:number`(詳細)へリダイレクトする
 
### 削除処理 `GET /nikke/bgm/delete/:number`
- 入力:パスパラメータ `number`
- 処理:`bgm.splice(number, 1)` で配列から取り除く
- 出力:`/nikke/bgm`(一覧)へリダイレクトする

## ソースコード

- GitHubのリポジトリ:https://github.com/koki200103/webpro_06
- サーバー本体([app5.js](app5.js))
- 一覧ページ([nikke_bgm.ejs](views/nikke_bgm.ejs))
- 登録フォーム([nikke_bgm_new.html](public/nikke_bgm_new.html))
- 詳細ページ([nikke_bgm_detail.ejs](views/nikke_bgm_detail.ejs))
- 編集ページ([nikke_bgm_edit.ejs](views/nikke_bgm_edit.ejs))