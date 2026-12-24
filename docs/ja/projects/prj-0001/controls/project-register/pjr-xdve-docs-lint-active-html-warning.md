---
specdojo:
  id: prj-0001:pjr-xdve-docs-lint-active-html-warning
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-24T13:18:22Z"
  due_on: "2027-01-05"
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

| No  | 作業                                         | 担当 | 状態 | メモ |
| --- | -------------------------------------------- | ---- | ---- | ---- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | open | -    |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | open | -    |
| 3   | 検証し、対応結果にまとめる                   | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- 元の指摘と案: [[prj-0001:pjr-fjvr-audit-0200-docs-quality]] の No 9、[[prj-0001:pjr-cakz-audit-rest-docs]] の案 B
