---
specdojo:
  id: prj-0001:pjr-xdve-docs-lint-active-html-warning
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-24T13:18:22Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-24T15:16:19Z"
  conclusion: docs-lint に active-content を足し、サイトで動く HTML・script・Vue の式を警告する。終了コードは変えない
  derived_from:
    - PJR-FJVR
  commit_type: feat
  commit_scope: docs-lint
---

# PJR-XDVE docs-lint: サイトで動く HTML・script・Vue の式を警告する

## 1. 概要

文書サイトは Markdown の中の HTML・script・Vue の式をそのまま動かすため、書き間違いや agent の出力の見落としを commit の前に警告で見つける

## 2. 入力

- 2026-12-24 に indie が、推奨の案どおりに起票して進めることを承認した。変更は cli の feature ブランチに入れる
- PJR-FJVR No 9 の案 B: 描画する文書は信頼すると決めた上で、docs-lint の規則を足す。最初の版は警告にとどめる

## 3. 完了条件

- `cli:packages/docs-lint/` に、Markdown の中の次の 4 つを見つける規則がある: `script` の要素、イベントの属性（`onclick` など）、`javascript:` のリンク、コードの外の Vue の式（二重の波かっこ）。
- 見つけたものは、ファイル・行・理由を示す警告にとどめ、終了コードを失敗にしない。既存の利用者の lint が急に落ちないようにするためである。
- インラインコードとコードブロックの中、`details`・`a`・`br`・`sub` など今のページが使う HTML は警告しない。`docs/ja/` と `docs/en/` の今の文書に流した件数と、警告が出た箇所の扱いを対応結果に書く。
- 利用者がどう流すか（単独のコマンドか、変更分の lint に含めるか）は、警告が失敗にならないことを保てる方を選び、理由を対応結果に書く。
- 文書サイトのガイドに、「描画する文書はすべて信頼するものとして扱う。レビューしていない文書からサイトを組み立てない」という決まりと、この規則の使い方、`repos` のリポジトリで lint を流さないと効かないことが書いてある。
- サイトの描画の動きは変えない。
- 動きを変える所には再現するテストを先に足し、直す前に落ちて直した後に通ることを、対応結果に書く。
- 日本語の文書を変えたら、同じ箇所の英語版（`docs/en/` の対応する文書）も訳し直し、`translated_from` を更新する。`index stale-translations` で古い翻訳が 0 件になる。訳を直さずにハッシュだけを合わせない。
- 公開済みの版の変更履歴は変えない。`CHANGELOG.md` も変えず、対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く（影響が無ければ「なし」）。
- 保護された設定（`package.json`・`lefthook.yml`・`.specdojo/`・`.agents/` など）の変更が要るときは、書き換えずに、案を個票の対応結果と報告の `handoff` に書く。
- 変えた範囲の整形・lint・型検査と、関係する単体テストが通る。全件のテストと `docs:build` は executor が流さず、報告の validations にも載せない。全件のテストは親の検証で、`docs:build` は統合の後にオーケストレーターが確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                  |
| --- | -------------------------------------------- | ---- | ---- | ----------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 警告だけのサブコマンドにし、`changed md` からも流す   |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | `active-content` を追加。ガイドの日英と README も更新 |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテスト・lint・型検査は親の検証で確かめる        |

## 5. 対応結果

### 5.1. 実施内容

- `specdojo-docs-lint active-content [paths...]` を足した。`script` の要素、イベントの属性、`javascript:` のリンク、コードの外の Vue の式を、ファイル・行・理由の警告で示す。文は `output_locale` の言語で出す。
- 警告があっても終了コードは 0。対象のファイルが無いときは 1、オプションの誤りは 2 にした。書き間違えたパスを合格に見せないためである。
- イベントの属性には、Vue の `@click`・`v-on:` と、サイトが属性に変える `{onclick=...}` も含めた。`v-pre` の中の式は、サイトが計算しないため警告しない。
- HTML の読み方は MD063 と同じ処理を共有した。MD063 の判定と、サイトの描画は変えていない。
- 文書編集ガイド（日英）に「描画する文書を信頼できるものに限る」の節を足し、信頼の決まり、使い方、`repos` のリポジトリで流さないと効かないことを書いた。

### 5.2. 流し方と理由

単独のコマンドと、`changed md` の両方で流す。`changed md` は markdownlint の後に `docs/` の下のファイルへ流し、終了コードは markdownlint のものを保つ。markdownlint の独自の規則にはしなかった。独自の規則は既定で error になり、警告に下げるには利用者ごとの設定が要る。reporter の result の検査でも違反に数えられるおそれがある。

### 5.3. 今の文書に流した件数

件数は、コマンドと同じ検出関数を一時的なテストから呼んで数えた。

| 対象                       | ファイル数 | 警告 |
| -------------------------- | ---------- | ---- |
| cli の `docs/ja/`          | 641        | 0    |
| cli の `docs/en/`          | 419        | 0    |
| この project の `docs/ja/` | 9667       | 0    |

最初の版では、この project の result 1 件に、値のない波かっこ（`{@code ...}`）を誤って 4 件警告した。値のある属性だけを見るように規則を直し、文書は変えていない。

### 5.4. テスト

- 実装の前に `active-content.test.ts` を流し、検出のモジュールが無いため失敗した。検出の関数を作り、コマンドと `changed` につなぐ前に流すと、つなぎの 6 件が失敗した。検出の各ケースは、関数ができた後に初めて動き、すべて通った。
- 誤検出のケースは、足して失敗を確かめてから直した。
- つないだ後は、docs-lint と関係するテスト 20 ファイル・295 件が通った。Vue の式の 13 ケースは、VitePress と Vue の実際の読み取りとも突き合わせた。
- `index stale-translations` は、466 件のうち古い翻訳 0 件。

### 5.5. 残る制限と申し送り

- 字下げのコードブロックの中の `{{ }}` は、サイトで計算されることを確かめた。完了条件が「コードブロックの中は警告しない」のため警告せず、ガイドと README に書いた。警告に変えるかは indie が決める。
- `:href` などの Vue の属性の式と、`<!--@include: -->` で取り込む先は見ない。
- commit の hook には入れていない。cli の hook で流すなら、保護された `lefthook.yml` の `markdown` の `run` の末尾に `&& node packages/docs-lint/bin/specdojo-docs-lint.js active-content {staged_files}` を足す案がある。`config scaffold --lefthook` の雛形も変えていない。
- 一時的なテスト `cli:tmp/measure.test.ts` を消せなかった。`tmp/` は git の対象外で、消してよい。
- `docs:build` は、統合の後にオーケストレーターが確かめる。

### 5.6. CHANGELOG に書く事項

- 追加: `specdojo-docs-lint active-content` を足しました。文書サイトで動く `script`・イベントの属性・`javascript:` のリンク・Vue の式（`{{ }}`）を警告します。`changed md` でも `docs/` の下の変えた文書に流れます。警告だけで、終了コードは変わりません（PJR-XDVE）。

## 6. 関連ドキュメント

- 元の指摘と案: [[prj-0001:pjr-fjvr-audit-0200-docs-quality]] の No 9、[[prj-0001:pjr-cakz-audit-rest-docs]] の案 B
