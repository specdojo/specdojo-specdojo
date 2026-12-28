---
specdojo:
  id: prj-0001:pjr-0rhh-kata-pre-confirm-fixes-3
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
  registered_at: "2026-12-28T01:12:42Z"
  due_on: null
  completed_at: "2026-12-28T03:28:33Z"
  conclusion: 影響調査・切替・運用の型の列と見出しをそろえ、対象名の決まりを 11 種で直した。0.23.0 に入る
  derived_from:
    - PJR-3FMY
    - PJR-1J4S
    - PJR-V9RD
  commit_type: fix
  commit_scope: kata
---

# PJR-0RHH 影響調査・切替・運用の型の列と見出しをそろえ、対象名の決まりを直す

## 1. 概要

indie の決定（列の名前・見出し・対象名の付け方）と、運用の型の矛盾の直しを反映する。

## 2. 入力

- 由来: PJR-3FMY・PJR-1J4S・PJR-V9RD（Fable のレビュー）と、indie の決定（2026-12-28）
- indie の決定
  - E1: 影響調査の 4 種の列の名前をそろえる。`imp-business` の「実施時期」を「期限」に、`imp-operations` の「運用判断への影響」を「判断・対応への影響」に、サマリの「主な対象業務」「主な対象運用」を「主な影響対象業務」「主な影響対象運用」にする
  - E2: `cop-index` の見出しを `cop` の表記に、`otp-index` の「関連ドキュメント（必須）」を「関連ドキュメント」にする。`opr-index` と `opr` の見出しは変えない
  - E3: 対象別の文書の `<term>` を「用語集の論理名キー」とする文を、11 種とも「対象を表す英小文字 kebab-case の名詞句。用語集に同じ概念の用語があれば、その呼び方に合わせる」の意味に直す
  - E4: `ifx-msg` の sample は変えない
  - recipe の要否は PJR-SQNJ で決める。template は、rulebook と sample が確定した後に、無い型へ足す
- 対象: `cli:docs/ja/specdojo/` の `imp-business`・`imp-operations`・`cop-index`・`cop`・`otp-index`・`otp`・`opr`・`opd`・`dmd`・`mtp`・`atc-index`・`etc-index`・`itc-index`・`stc-index`・`utc-index` の型と、対応する英語版
- 確定済み（`ready`）の型に直す所があれば、E3 の文だけを直す
- 入れる版: 0.23.0

### 2.1. PJR-1J4S の直すことの一覧の写し

次の表は、直す場所と直し方の案を示す。「時期」は、確定の前に直すものを「前」、確定の後でも利用者が困らないものを「後」とする。

| No  | 型          | 時期 | 直す場所                                                                                                        | 直し方の案                                                                                                                                                                                                                  |
| --- | ----------- | ---- | --------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | `opr`       | 前   | `opr-rulebook.md` の 23・27・38〜40・64・93〜97・157 行、`opr-template.md` の 20・97 行                         | 対象を `opr-<term>` だけにし、`opr-index` の記述基準は `opr-index-rulebook.md` を正本とすると 1 文で書く（`opd-rulebook.md` の 24 行と同じ形）。`opr-index` だけに当てはまる文（SSOT の明示、分冊が無い場合の書き方）を削る |
| 2   | `opr`       | 前   | `opr-rulebook.md` の 65〜67 行                                                                                  | ファイル名を「ID のローカル部と同名を推奨」に直し、日本語のファイル名は命名の標準の例外運用に従うと書く。`opr-index-rulebook.md` の 40 行は分冊のファイル名も同名を推奨しており、今は 2 つの rulebook で案内が違う          |
| 3   | `opd`       | 後   | `opd-rulebook.md` の 36 行                                                                                      | 「`opr-index` 等」の記述基準の正本を、`opr-index-rulebook.md` と `opr-rulebook.md` の 2 つにする                                                                                                                            |
| 4   | `cop-index` | 後   | `cop-index-sample.md` の 45・55・143 行                                                                         | 同じ題材の `cop-sample.md`（`cop-cutover-day`）と合わせる。143 行の「分冊: （本書のみ）」を分冊への導線に直し、最終棚卸と最初の販売の実施者を `cop-sample.md` の 48・58 行とそろえる                                        |
| 5   | `otp`       | 後   | `otp-rulebook.md` の 63 行                                                                                      | 「分冊が無い場合も `（本書のみ）` と書き空欄にしない」を削る。分冊そのものの型には当てはまらず、`otp-sample.md` の 133〜141 行もこの記述を持たない                                                                          |
| 6   | `opr`       | 後   | `opr-access-control-sample.md` の 166 行と、ほかの分冊の sample 6 件の同じ行（164・193・161・173・140・142 行） | 「移行・切替の計画は初期リリースで扱わない」を「本書の手順は移行・切替の計画を参照しない」に直す。同じ題材に `mip-index`・`cop`・`otp` の sample があり、`otp-index-sample.md` の 109 行は `opr-index` へ引き継ぐと書く     |

1 番の根拠は次のとおりである。`opr-rulebook.md` は 23 行で `opr-index` も対象とし、77 行で成果物の `rulebook` に自分の ID を求める。`opr-index-rulebook.md` は 50 行で `opr-index` の `rulebook` に自分の ID を求める。見出しも、template は「概要」「日次・週次・月次点検手順」、`opr-index-rulebook.md` の 58・60 行は「概要（index）」「日次/週次/月次点検手順」で違う。`opr-index` を初めて書く人は、どちらの rulebook を宣言し、どちらの見出しで書くかを決められない。

英語版（`cli:docs/en/specdojo/`）に同じファイルがあるため、直すときは英語版も合わせる。

### 2.2. PJR-3FMY の、列の名前を直す場所の写し

D1 を A にするときに直す場所は次のとおり。

- `docs/ja/specdojo/rulebooks/imp-business-rulebook.md` の 63 行・72 行・118 行（実施時期）、70 行（主な対象業務）。
- `docs/ja/specdojo/samples/imp-business-sample.md` の 49 行（主な対象業務）、72 行・95 行（実施時期）。
- `docs/ja/specdojo/rulebooks/imp-operations-rulebook.md` の 77 行（主な対象運用）、80 行・142 行（運用判断への影響）。
- `docs/ja/specdojo/samples/imp-operations-sample.md` の 60 行・62 行（主な対象運用）、101 行（運用判断への影響）。

## 3. 完了条件

- E1〜E3 の決定を、rulebook・sample・template・recipe のある物すべてに反映してある。本文での章と列の参照も直してある。
- 2.1 の一覧の 1〜6 を直してある。
- `opr`・`cop`・`otp` の Frontmatter は、`template` が無いものは項目を省き（要るが、まだ無い）、`recipe` は `undecided` にしてある。
- 見出しと列の名前の変更で、ほかの型・ガイド・実装・テストの参照がずれないことを検索で確かめ、ずれるものは直してある。
- 直した後に、入口と分冊、rulebook と sample の間で、章と列の名前が一致することを確かめてある。
- 英語版をそろえ、翻訳元のハッシュを更新してある。
- 上のほかの言い回しや構成は変えない。文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案と、すでに型を使っている利用者への影響を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。型の採点も流さない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                 |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 3 件の対応結果と日英の型を確認し、列・見出し・記述の不一致を確認した |
| 2   | 直してテストを足す                     | DEV  | done | 日英の型を修正し、参照検索と整合確認を実施。全件検査は親が実行する   |
| 3   | 対応結果にまとめる                     | DEV  | done | 変更内容、利用者への影響、残課題を以下に記録した                     |

## 5. 対応結果

影響調査の列、カットオーバーと運用切替の見出しを日英で統一し、対象名の決まりを 11 種の rulebook に反映した。運用手順の対象を分冊に限定し、命名・正本の参照・sample の担当者と計画の説明を修正した。`cop`・`otp`・`opr` の recipe を未決定とし、存在しない template の宣言を省いた。対応する英語版と翻訳元ハッシュを更新した。英語版のないテスト一覧 5 種は日本語版のみを変更した。

旧表記を型・ガイド・実装・テストから検索し、別の型固有の見出しや別名の禁止例を除いて参照漏れがないことを確認した。入口と分冊の見出し、および rulebook と sample の列名を突き合わせた。型の採点と全件検査は実行していない。recipe の要否と不足する template の追加はそれぞれ後続の判断・作業に委ねる。

### CHANGELOG に書く事項

- 区分: Fixed
- 文案: 影響調査・切替・運用の型の列名、見出し、対象名の規則と sample の矛盾を修正した。
- 利用者への影響: 既存の影響調査と切替計画は、変更した列名・見出しを新しい表記に合わせる必要がある。対象名の規則の変更自体は既存 ID の改名を求めない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-1j4s-kata-confirm-review-operations|運用の型のレビュー]]。
