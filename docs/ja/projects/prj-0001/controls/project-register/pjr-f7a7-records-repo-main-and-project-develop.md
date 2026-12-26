---
specdojo:
  id: prj-0001:pjr-f7a7-records-repo-main-and-project-develop
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: decision
  item_status: open
  priority: high
  owner: PO
  registered_at: "2026-12-26T08:27:39Z"
  derived_from:
    - prj-0002:PJR-66SZ
---

# PJR-F7A7 記録用リポジトリは main で始め、統合ブランチ project/`<project-id>`/develop を対話で作る

## 1. 背景

導入の手順は git init -b develop で始め、公開前の PJR-6JDC は develop を統合ブランチとして設定に書く。main に最初の commit を置き、project/`<project-id>`/develop をオーケストレーターとの対話で作る形に改めるかを決める

## 2. 入力

- 利用者の提案（2026-12-26、prj-0002 の LP の見直しで）: git init -b main で始め、統合ブランチは project/`<project-id>`/develop とし、オーケストレーターとの対話で作るのが自然
- 理由: main に共通の土台だけを置けば、2 つ目の project を 1 つ目の途中の記録を含めずに分けられる。develop を共有すると、同じブランチを 2 つの作業フォルダで開けず、project ごとに並行して exec run しにくい
- 確認（2026-12-26、specdojo 0.21.0 の使い捨てリポジトリ）: main で init して commit し、brief が案内する git branch project/prj-0001/develop で作って切り替え、register add --commit まで通った。段階は operating になった。exec run は試していない
- 確認: 最初の commit の前は、brief の案内する git branch が失敗する。PJR-6JDC は、commit が無いときに先に commit するよう案内する変更を含む
- 見直しの対象: 公開前の PJR-6JDC の「develop の上で作った project は `integration_branch` に develop を書く」変更、Git ブランチ運用標準の「別リポジトリ構成のブランチ」（develop 1 本）、README、Quick Start、オンボーディングの案内。オーケストレーターは main に commit しないため、最初の commit は利用者が行う想定
- 期限は未定。PJR-6JDC を含む版の公開の前に決めるのが望ましい
- 仕分け（2026-12-26、specdojo-orchestrator）: 理由: 公開前の PJR-6JDC に関わるため、次の版の前に indie の判断を求める。勧めは案 B

## 3. 検討した選択肢

| 選択肢 | 内容                                                                                                                                             | 利点                                                                                                                                     | 懸念                                                                                                        |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| A      | `develop` で始めて、そのまま統合ブランチにする（PJR-6JDC の今の実装）                                                                            | ブランチが 1 本で、最初の手順が最も短い                                                                                                  | 2 つ目の project が 1 つ目の途中の記録を含む。同じブランチを 2 つの作業フォルダで開けず、並べて実行しにくい |
| B      | `main` に土台だけを commit し、`project/<project-id>/develop` をオーケストレーターとの対話で作る。`develop` で始めた利用者の設定はそのまま使える | 省略時の設定と同じ名前で、設定に書き足さなくてよい。project を後から足しても分けられる。使い捨てのリポジトリで起票まで通ることを確認済み | 最初に commit とブランチの作成が 1 回ずつ増える。標準・README・Quick Start・案内の直しが要る                |
| C      | 案内は A のままにし、2 つ目の project を足すときに分ける手順を書く                                                                               | 今の実装を変えない                                                                                                                       | 後から分ける作業が、記録の移し替えを伴って重い                                                              |

オーケストレーターのお勧めは B。PJR-6JDC の「`develop` の上で作ると設定に `develop` を書く」動きは、まだ公開していないため、今なら利用者に影響なく直せる。この動きは、`develop` で始めた人のために残し、案内だけを B に変えることを勧める。`main` への最初の commit は利用者が行う。

## 4. 決定内容

_TODO_: 採択した内容を明確に記載する。

## 5. 採択理由

- _TODO_: 判断根拠を記載する。

## 6. 承認

| 項目     | 内容   |
| -------- | ------ |
| 決定者   | _TODO_ |
| 決定日   | _TODO_ |
| 承認方式 | _TODO_ |
| 証跡     | _TODO_ |

- 承認方式は `commit` または `PR` を記載する。`PR` の場合は証跡に PR URL と merge SHA を本文テキストで記載する。
- 不可逆・高リスク・framework schema 破壊的変更に該当する決定は `PR` 方式で承認する。

## 7. 影響範囲とフォローアップ

| 項目       | 内容   |
| ---------- | ------ |
| 影響範囲   | _TODO_ |
| 必要な対応 | _TODO_ |
| 追跡先     | _TODO_ |

## 8. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
