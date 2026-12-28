---
specdojo:
  id: prj-0001:pjr-qz03-based-on-range-standard
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-28T02:38:20Z"
  due_on: null
  block_reason: "executor rate limit reached; rate limit fallback: agy-opus-executor -> carbon-executor at 2026-12-28T03:52:29.414Z"
  derived_from:
    - PJR-B1WJ
  commit_type: fix
  commit_scope: kata
---

# PJR-QZ03 based_on に書ける範囲の決まりを標準に書き、型から参照する

## 1. 概要

勧められた根拠を書くと検査で止まる型が多いため、決まりを標準に書いて型から参照する。動かない検査のコマンドも直す。

## 2. 入力

- 由来: PJR-B1WJ の残課題
- 成果物カタログの検査は、`based_on` に書いた文書が `depends_on` をたどった範囲に入ることを求める。この決まりが文書の標準に無く、多くの型の rulebook が、範囲の外の根拠を勧めている。型ごとに足すより、標準に 1 か所書いて参照するほうが漏れない
- `bdd`・`pm-members`・`ifx-file` の rulebook とドキュメントメタ情報標準が、利用者のリポジトリに無い script を案内している。`gl` は PJR-B1WJ で直した
- 入れる版: 0.23.0

### 2.1. 範囲を知らずに間違える型（PJR-B1WJ の写し）

rulebook の `based_on` の説明に範囲の注意が無く、勧める根拠が同梱カタログの `depends_on` の推移閉包に入らない型を挙げる。rulebook の行とカタログを目で突き合わせた結果で、実際のエラーは起こしていない。エラーになるのは、根拠の成果物も同じプロジェクトのカタログに載せた場合である。

| 型                                                                                                                                        | 勧める根拠                                          | 同梱カタログの `depends_on`                                                 |
| ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------- | --------------------------------------------------------------------------- |
| `cop-index`                                                                                                                               | 切替判断に使った成果物（例は無い）                  | `mip-index`・`mtp-index`。`opd-*`・`nfr-*`・`dmd-<term>` は外               |
| `otp-index`                                                                                                                               | 作成済み文書（例の `cop-index` は範囲の中）         | `cop-index`。監視や体制の根拠になる `opd-*` は外                            |
| `dmd`                                                                                                                                     | `br-*`・`nfr-*`                                     | `dmd-index`                                                                 |
| `opd`・`opr`                                                                                                                              | `opd` は `nfr-*`・`sac-*`・`br-*`、`opr` は `nfr-*` | `opd-index`、`opr-index`                                                    |
| `bes-index`                                                                                                                               | 概念データフロー図（全体概要）                      | なし                                                                        |
| `br`・`uis`・`bds`                                                                                                                        | 先行成果物、業務プロセス・機能・イベント            | なし                                                                        |
| `nfr-index`                                                                                                                               | 業務仕様・アーキテクチャ方針・運用方針              | なし                                                                        |
| `nfr-availability`・`nfr-integrity`・`nfr-maintainability`・`nfr-operations`・`nfr-performance`・`nfr-reliability`・`nfr-security-safety` | 業務や規程などの根拠文書                            | `nfr-index`                                                                 |
| `cbt-policy`                                                                                                                              | 受入条件・非機能要件・I/F 仕様                      | なし                                                                        |
| `cbt-contracts`・`cbt-consistency`・`cbt-smoke`                                                                                           | 契約や突き合わせの正本                              | `cbt-*` だけ                                                                |
| `sysd-index`・`tsd-index`・`tsd`・`ifd-mermaid`                                                                                           | 直接の根拠、上位設計、上位構成図                    | なし                                                                        |
| `cdfd-overview`                                                                                                                           | 目的・範囲・業務要求の根拠                          | 同梱カタログは `cdfd-_TERM_` で、なし                                       |
| `prj-stakeholder-register`                                                                                                                | 憲章                                                | `prj-overview`。憲章がこの文書に依存するため、`depends_on` へ足すと循環する |
| `prj-assumptions-constraints-dependencies`                                                                                                | 憲章                                                | `prj-scope`                                                                 |
| `pm-communication-plan`                                                                                                                   | ステークホルダー登録簿                              | `pm-plan`                                                                   |

- 同梱カタログに載っていないが、カタログへ足すと同じことが起きうる型は、`cop`（例に `dmd-*` がある）・`otp`・`tsp-index`・`etc-index`・`stc-index`・`sysd`・`dss`・`cdr` である。`atc-index`・`itc-index`・`utc-index` には注意がある。
- 根は、検査の決まりが [[specdojo:document-metadata-standard|ドキュメントメタ情報標準]] と [[specdojo:rulebook-authoring-standard|Rulebook 記述標準]] に無いことにある。型ごとに足すより、標準に 1 か所書いて参照するほうが漏れない。

## 3. 完了条件

- `based_on` に書ける範囲の決まりが、文書の標準に 1 か所あり、カタログを使う場合と使わない場合を分けてある。範囲の外の成果物を根拠にするときに、先に `depends_on` へ足すことも書いてある。
- 2.1 の型の rulebook から、その決まりを参照してある。型ごとに違う注意が要る場合（足すと依存が循環する `prj-stakeholder-register` など）は、扱いの案を対応結果に書いてある。
- 検査のエラーの文から、直し方がわかる。わからなければ直してある。
- `bdd`・`pm-members`・`ifx-file` の rulebook とドキュメントメタ情報標準の検査のコマンドが、利用者のリポジトリで動く。使い捨てのリポジトリで確かめてある。
- ドキュメントメタ情報標準に残る一覧の略号 `BEL` を、一覧の型の呼び方に合わせてある。
- 確定済みの型は、上の直しの行だけを直す。英語版をそろえ、翻訳元のハッシュを更新してある。
- 文書の `status`・`CHANGELOG.md`・保護された設定は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ |
| --- | -------------------------------------- | ---- | ---- | ---- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | open | -    |
| 2   | 直してテストを足す                     | DEV  | open | -    |
| 3   | 対応結果にまとめる                     | DEV  | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
