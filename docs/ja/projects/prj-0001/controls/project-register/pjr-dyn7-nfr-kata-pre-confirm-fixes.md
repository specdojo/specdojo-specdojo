---
specdojo:
  id: prj-0001:pjr-dyn7-nfr-kata-pre-confirm-fixes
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
  registered_at: "2026-12-28T00:27:05Z"
  due_on: null
  completed_at: "2026-12-28T00:52:41Z"
  conclusion: 非機能要件の型 9 種の、要件 ID の決まり・列の名前・必須の見出しなどの食い違いを、レビューと決定に沿ってそろえた
  derived_from:
    - PJR-5WRB
  commit_type: fix
  commit_scope: kata
---

# PJR-DYN7 非機能要件の型 9 種の、確定の前の食い違いを直す

## 1. 概要

要件 ID の欠番の決まり・ID の列の名前・必須の見出しなどを、Fable のレビューと indie の決定に沿ってそろえる。

## 2. 入力

- 由来: PJR-5WRB（Fable による非機能要件の型 9 種のレビュー）の対応結果。場所と直し方の案は、そこの「indie が決めること」「直すことの一覧」「確定の後でよいこと」にある
- indie の決定（2026-12-28）
  - D1: recipe の要否は PJR-SQNJ で全体を確かめて決める。template は、rulebook と sample が確定した後に足す
  - D2: 8 分冊とも、廃止・統合した要件 ID は欠番のまま残し、再利用しない
  - D3: 要件一覧と測定の表の ID の列の名前を `要件ID` にそろえる
  - D4: `nfr-index` の必須の見出しを、分冊と同じ「関連ドキュメント導線」にし、表の列の名前を「判断記録」にする
- 対象: `cli:docs/ja/specdojo/rulebooks/` と `cli:docs/ja/specdojo/samples/` の `nfr-*`、対応する英語版
- 入れる版: 0.23.0

## 3. 完了条件

- D2・D3・D4 の決定を、9 種の rulebook と sample に反映してある。
- PJR-5WRB の F1〜F4 を直してある。`nfr-usability` のプロジェクト文書の扱いは、ほかの 8 種と同じプロダクト文書だけにする。
- D1 に合わせ、template は「要るが、まだ無い」を表す形（Frontmatter の `template` の項目を省く）にし、本文の `_UNDECIDED_` の行を外す。recipe は、PJR-SQNJ で決まるまで「未判断」（`undecided`）にする。9 種でそろえる。
- 「確定の後でよいこと」の 3 点も直してある。
- 見出しと列の名前の変更で、ほかの型・ガイド・実装・テストの参照がずれないことを検索で確かめ、ずれるものは直してある。
- 英語版をそろえ、翻訳元のハッシュを更新してある。
- 上のほかの言い回しや構成は変えない。文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。すでに型を使っている利用者への影響（見出しと列の名前）も書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。型の採点も流さない。

## 4. 作業内容

| No  | 作業                                          | 担当 | 状態 | メモ                                                                                                                   |
| --- | --------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、直す場所を決める  | DEV  | done | PJR-5WRB の対応結果は読める版では未記入のため、実行記録の `evidence.json` の要旨から D1〜D4 と F1〜F4 の場所を特定した |
| 2   | D1〜D4 と F1〜F4 を日本語版と英語版に反映する | DEV  | done | 文書だけの変更のため、テストは足していない                                                                             |
| 3   | 「確定の後でよいこと」の 3 点を直す           | DEV  | done | 3 点の中身は、再開の指示で受け取った                                                                                   |
| 4   | 対応結果にまとめる                            | DEV  | done | -                                                                                                                      |

## 5. 対応結果

D1〜D4、F1〜F4、「確定の後でよいこと」の 3 点を、日本語版と英語版に反映した。

### 5.1. 実施内容

対象は `cli:docs/ja/specdojo/` と `cli:docs/en/specdojo/` の `nfr-*`。

| 区分 | 直した内容                                                                                                                    | 直した型                                                                                                                |
| ---- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| D1   | `recipe` を `undecided` にし、`template` の項目を省いた。要否を書いた本文の行（`_UNDECIDED_` の行と「型の構成」の行）を外した | 9 種の rulebook                                                                                                         |
| D2   | 「廃止・統合した要件 ID は欠番のまま残し、再利用しない」にそろえた                                                            | 8 分冊の rulebook                                                                                                       |
| D3   | 要件一覧と測定の表の `id` の列を `要件ID`（英語版は `Requirement ID`）にした                                                  | `nfr-integrity`・`nfr-maintainability`・`nfr-reliability`・`nfr-security-safety`・`nfr-usability` の rulebook と sample |
| D4   | 見出しを「関連ドキュメント導線」、表の列を「判断記録」にした                                                                  | `nfr-index` の rulebook と sample                                                                                       |
| F1   | 「位置づけ」の表で `sac-*` と `cbt-contracts` の行を分け、`sac-*` を「受入条件を設ける場合は必須」にして記述ガイドと合わせた  | `nfr-integrity`・`nfr-reliability` の rulebook                                                                          |
| F2   | 判定者の例を「BA・QE」にした。文書 ID と `part_of` からプロジェクト文書の場合を外した                                         | `nfr-usability` の rulebook                                                                                             |
| F3   | 基準が未決で記録だけの要件を契約の行から外し、「基準が決まってから足す」と書いた                                              | `nfr-index`・`nfr-maintainability`・`nfr-performance`・`nfr-reliability` の sample                                      |
| F4   | 文書 ID と要件 ID の「推奨する」を「とする」にした                                                                            | `nfr-availability`・`nfr-security-safety`・`nfr-usability` の rulebook                                                  |
| 後 1 | `part_of` の値を `[nfr-index]`（配列）にし、`nfr-operations` と sample の書き方に合わせた                                     | `nfr-operations` を除く 7 分冊の rulebook                                                                               |
| 後 2 | 禁止事項の章の指し方を、番号（6.3）から章の名前「完全性要件一覧」に変えた                                                     | `nfr-integrity` の rulebook                                                                                             |
| 後 3 | 導線の対象から `nfr-index` を外す書き方をやめた。sample の導線の表に `nfr-index` の行を足し、表の前の文も合わせた             | `nfr-maintainability` の rulebook と sample                                                                             |

- 「後 1」〜「後 3」は「確定の後でよいこと」の 3 点である。
- F3 で外した要件は `nfr-rel-001`・`nfr-rel-003`・`nfr-mnt-003`・`nfr-perf-002`・`nfr-perf-004`。`nfr-index` の sample では、分冊が先に同じ扱いにしていた `nfr-avl-001`・`nfr-sec-012` も合わせた。暫定の基準で判定する要件は残した。根拠は [[specdojo:cbt-contracts-rulebook|契約一覧 作成ルール]] の、値を記録するだけの測定は行にしない決まりである。
- D1 に伴い、成果物一覧（`deliverables-reference.md`）の型の列が `te:— re:—` に変わる。日本語版はコマンドで作り直し、英語版は手で合わせた。
- 英語版の翻訳元のハッシュを更新した。

### 5.2. 確かめたこと

- 変更前の見出し・列の名前・言い回しは、9 種の日英の rulebook と sample に残っていない。
- 変更前の `nfr-index` の見出しを参照するほかの型・ガイド・実装・テストは無い。テストが読む `nfr-*` の sample は要件 ID の形だけを見ており、列の名前に依存しない。
- 英語版の `nfr-*` 18 件の翻訳元のハッシュは、正本の SHA-256 と一致する。`index stale-translations` は D1〜D4 と F1〜F4 の反映の時点で 0 件だったが、後 1〜後 3 の反映の後は承認が要るため流していない。
- `check:kata-column` は最新、`validate:schema:rulebook-enums` は合格。

### 5.3. 残課題

- F1〜F4 は、レビューの行番号と直し方の案の本文を読めないまま、要旨から直した。本文が戻ったら突き合わせる。
- `nfr-performance` の rulebook も「位置づけ」の表で `sac-*` を必須とし、`nfr-index` の「受入条件を設ける場合」と合わない。F1 の対象に無いため変えていない。直すかは indie が決める。

### 5.4. CHANGELOG に書く事項

- 区分「変更」: 「非機能要件の型 9 種で、要件一覧と測定の表の ID の列を `要件ID` に、`nfr-index` の必須の見出しを「関連ドキュメント導線」に、その表の列を「判断記録」にそろえました。廃止・統合した要件 ID は、8 分冊とも欠番のまま残し、再利用しません。`nfr-usability` はプロダクト文書だけを対象にします。」
- 区分「修正」: 「非機能要件の型で、`sac-*` の必須の扱い、判定者の例、文書 ID と要件 ID の決まり、`part_of` の値の書き方（配列）の食い違いを直しました。`nfr-maintainability` も、ほかの分冊と同じく `nfr-index` への導線を置きます。基準が未決で値を記録するだけの要件は、sample の契約の行から外しました。」
- すでに型を使っている利用者への影響:
  - 要件一覧などの列の名前が `id` の文書は、`要件ID` に変える。要件 ID の値は変わらない。
  - `nfr-index` の見出し「関連ドキュメント導線（SAC/CBT/OPD/OPR/DEC）」と列「判断記録（DEC）」を、新しい名前に変える。見出しへのリンクがあれば合わせて直す。
  - 欠番を詰める運用をしていた場合は、今後は詰めない。すでに振り直した ID は戻さなくてよい。
  - `nfr-usability` をプロジェクト文書として置いている場合は、プロダクト文書へ移す。
  - `part_of` を 1 語で書いている分冊は、配列に変える。`nfr-maintainability` の導線の表に `nfr-index` の行が無ければ足す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-5wrb-kata-confirm-review-nfr]]（由来）
- [[prj-0001:pjr-sqnj-kata-recipe-necessity]]（recipe の要否）
- [[specdojo:nfr-index-rulebook]]
- [[specdojo:cbt-contracts-rulebook]]
- [[specdojo:kata-guide]]
