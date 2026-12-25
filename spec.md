# NIKKE キャラクター紹介システム 開発者向け仕様書

## 概要

本書は，NIKKE キャラクター紹介システムの開発者向け仕様書である．キャラクターの一覧表示，詳細表示，追加，更新，削除を，統一したURLとHTTPメソッドで提供する．
データは変数 `characters` に保持する．

## データ構造

データは配列 `characters` に保持し，1要素が1人のキャラクターを表す．
データ構造の詳細は以下の表に示す．

項目名 | 型 | 内容 | 例 
-|-|-|-
name| 文字列| キャラクター名| ラピ
troop | 文字列 | 所属部隊 | カウンターズ
type | 文字列 | 属性(灼熱/水冷/電撃/風圧/鉄甲) | 灼熱
weapon | 文字列 | 使用武器 | サブマシンガン
burst | 文字列 | バーストの段階(1〜4) | 3
rare | 文字列 | レア度(R / SR / SSR) | SR

## ページ遷移

### 遷移図

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: キャラクター名からリンク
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
 
リソース名は `/nikke/characters` を基本にしている．
 
機能 | メソッド | リソース名 | 処理後に表示するもの
-|-|-|-
一覧表示 | GET | `/nikke/characters` | 一覧ページ([nikke_characters.ejs](views/nikke_characters.ejs))
新規登録フォーム | GET | `/nikke/characters/create` | 登録フォーム([public/nikke_characters_new.html](public/nikke_characters_new.html))へ移動
新規登録処理 | POST | `/nikke/characters` | 一覧へ移動
詳細表示 | GET | `/nikke/characters/:number` | 詳細ページ([nikke_characters_detail.ejs](views/nikke_characters_detail.ejs))
編集フォーム | GET | `/nikke/characters/edit/:number` | 編集ページ([nikke_characters_edit.ejs](views/nikke_characters_edit.ejs))
更新処理 | POST | `/nikke/characters/update/:number` | 詳細ページ([nikke_characters_detail.ejs](views/nikke_characters_detail.ejs))へ移動
削除処理 | GET | `/nikke/characters/delete/:number` | 一覧へ移動

### 追加・更新・削除後に表示する内容
 
- 追加後:一覧ページ．追加したキャラクターは一覧の末尾に表示される．
- 更新後:詳細ページ．更新した内容がすぐ確認できる．
- 削除後:一覧ページ．削除したキャラクターが一覧から消える．

## リソース名ごとの機能の詳細

### 一覧表示 `GET /nikke/characters`
- 入力:なし
- 処理:配列 `characters` の全要素を取り出す
- 出力:`nikke_characters.ejs` に `data`(配列)を渡して表示する
- 一覧に表示する項目:キャラクター名，属性，バーストの段階

### 新規登録フォーム `GET /nikke/characters/create`
- 入力:なし
- 処理:登録フォーム(静的HTML)へリダイレクトする
- 出力:`public/nikke_characters_new.html`
- フォームの項目:name, troop, type, weapon, burst, rare
- 送信先:`POST /nikke/characters`

### 新規登録処理 `POST /nikke/characters`
- 入力:フォームの値(`req.body`)に，name, troop, type, weapon, burst, rare
- 処理:フォームの値から1件分のデータを作り，配列の末尾に追加する
- 出力:`/nikke/characters`(一覧)へリダイレクトする

### 詳細表示 `GET /nikke/characters/:number`
- 入力:パスパラメータ `number`(配列の添字)
- 処理:`characters[number]` を取り出す
- 出力:`nikke_characters_detail.ejs` に `number` と `data` を渡して表示する

### 編集フォーム `GET /nikke/characters/edit/:number`
- 入力:パスパラメータ `number`
- 処理:`characters[number]` を取り出す
- 出力:`nikke_characters_edit.ejs` に `number` と `data` を渡し，現在の値を入れたフォームを表示する

### 更新処理 `POST /nikke/characters/update/:number`
- 入力:パスパラメータ `number`，フォームの値(`req.body`)
- 処理:`characters[number]` の各項目を，フォームの値で上書きする
- 出力:`/nikke/characters/:number`(詳細)へリダイレクトする

### 削除処理 `GET /nikke/characters/delete/:number`
- 入力:パスパラメータ `number`
- 処理:`characters.splice(number, 1)` で配列から取り除く
- 出力:`/nikke/characters`(一覧)へリダイレクトする

## ソースコード

- GitHubのリポジトリ:https://github.com/koki200103/webpro_06
- サーバー本体([app5.js](app5.js))
- 一覧ページ([nikke_characters.ejs](views/nikke_characters.ejs))
- 登録フォーム([nikke_characters_new.html](public/nikke_characters_new.html))
- 詳細ページ([nikke_characters_detail.ejs](views/nikke_characters_detail.ejs))
- 編集ページ([nikke_characters_edit.ejs](views/nikke_characters_edit.ejs))

## 関連仕様書

- 利用者向け（キャラクター）：[NIKKE キャラクター紹介システム 利用者向け仕様書](spec_user.md)
- 管理者向け：[NIKKE 関連3システム 管理者向け仕様書](spec_admin.md)
- 開発者向け（他システム）：
  - [NIKKE BGM一覧システム 開発者向け仕様書](spec_bgm.md)
  - [NIKKE 限定イベントストーリー管理システム 開発者向け仕様書](spec_events.md)