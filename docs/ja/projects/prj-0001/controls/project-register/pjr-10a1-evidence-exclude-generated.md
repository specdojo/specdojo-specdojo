---
specdojo:
  id: prj-0001:pjr-10a1-evidence-exclude-generated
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
  registered_at: "2026-12-24T13:19:11Z"
  due_on: "2027-01-05"
  derived_from:
    - PJR-FJVR
  commit_type: feat
  commit_scope: trace
---

# PJR-10A1 根拠のハッシュから生成物の置き場を除く設定を足す

## 1. 概要

根拠に大きなディレクトリを指すと dist などの生成物まで読むため、利用者が除く置き場を設定できるようにする

## 2. 入力

- 2026-12-24 に indie が、推奨の案どおりに起票して進めることを承認した。変更は cli の feature ブランチに入れる
- PJR-FJVR No 20 の案 B: 除く設定を足す。常に除く案 C は、記録済みの baseline のハッシュが一斉に変わるため採らない

## 3. 完了条件

- 根拠（evidence）にディレクトリを指したときのハッシュの計算（`cli:src/shared/evidence-hash.ts`）と、`trace touched` の対象から、利用者が決めた生成物の置き場（`dist` など）を除く設定がある。
- 設定を書かないときは、今までと同じハッシュになる。記録済みの baseline が一斉に変わらないことを、同じ入力の前後のハッシュを比べるテストで確かめている。
- `dist` などを既定で除くことはしない。今も常に除いている `node_modules`・`.git`・`generated` の扱いは変えない。
- 設定を足した・変えたときに、対象の根拠のハッシュが変わることと、baseline の取り直し方が、設定リファレンスと trace の説明に書いてある。
- 根拠がファイルを直接指すときは、除く置き場の中にあっても除かない。
- 設定のキーの名前・置く場所・書き方（パスか glob か）は既存の設定の形に合わせて決め、理由を対応結果に書く。schema と設定の検証（誤ったキーや型のエラー）もそろえる。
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

- 元の指摘と案: [[prj-0001:pjr-fjvr-audit-0200-docs-quality]] の No 20、[[prj-0001:pjr-6j3d-audit-rest-grade]] の案 B
