---
specdojo:
  id: prj-0001:pjr-kxr4-split-multi-repository-guide
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  owner: DEV
  registered_at: "2026-12-17T21:24:52Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-17T23:38:35Z"
  conclusion: 複数リポジトリの運用ガイドを分け、cli の develop へ取り込んだ（30357a7）。
  derived_from:
    - PJR-VD9B
---

# PJR-KXR4 複数リポジトリの運用ガイドを、文書構成ガイドから分ける

## 1. 概要

文書の配置の説明と、統合・障害の手順では、読む人と場面が違うため分ける

## 2. 入力

- 利用者の承認（indie、2026-12-18）: 分割する

## 3. 完了条件

- `cli:docs/ja/specdojo/guides/multi-repository-guide.md`（複数リポジトリの運用ガイド）を新しく作り、`docs-structure-guide` の「別リポジトリ構成」の章のうち「result によるトレーサビリティ」「複数リポジトリの worktree と統合順序」「複数リポジトリの統合の失敗と再開」を移している。「現行実装の境界」と「設定・hook・CI の分担」は、運用の内容なら移し、配置の内容なら残し、分けた理由を対応結果に書く。規則・手順の意味は変えず、抜けがない。
- `docs-structure-guide` には、採用条件・レイアウト・文書の配置と、新しいガイドへの参照を残す。
- 移した章を指す参照（`branch-workflow-guide`・`exec-operation-guide`・`exec-worktree-guide`・`specdojo-config-reference`・`command-reference`・標準・設計書・`src` の文言とテスト）を、新しいガイドへ直している。
- 新しいガイドが `guide-authoring-standard` の構成に沿い、`status` は `draft` とする。文書の一覧（サイトのサイドバーの設定が要る場合はそれも）と、プロジェクトの `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-framework-docs.yaml` に、ほかのガイドと同じ形で載せている。
- 移すのに要らない書き直しはしない。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に区分と文案を書く。
- 型検査・テスト・lint は親の検証で確かめる。executor は、流していないコマンドを検証の欄に書かない。採点と実際の実行での確かめはオーケストレーターが行う。

## 4. 作業内容

| No  | 作業                                         | 担当         | 状態 | メモ                                                       |
| --- | -------------------------------------------- | ------------ | ---- | ---------------------------------------------------------- |
| 1   | 新しいガイドを作り、4 つの章を移す           | executor     | done | 移した本文は見出しの番号と階層だけを変えた                 |
| 2   | `docs-structure-guide` を配置の内容に絞る    | executor     | done | 残した章の番号を詰め、新しいガイドへの参照を足した         |
| 3   | 移した章を指す参照を直す                     | executor     | done | 5 つの文書を直した。`src`・テスト・標準・設計書は該当なし  |
| 4   | 文書の一覧・サイドバー・成果物カタログに足す | executor     | done | 全体概要ガイド、`sidebar-config.ts`、`dct-framework-docs`  |
| 5   | 新しいガイドの採点と、実際の実行での確かめ   | orchestrator | open | executor は grade を起動できないため、統合の後に実施が必要 |

## 5. 対応結果

### 5.1. 実施内容

- `cli:docs/ja/specdojo/guides/multi-repository-guide.md` を `draft` で作り、「現行実装の境界」「result によるトレーサビリティ」「複数リポジトリの worktree と統合順序」「複数リポジトリの統合の失敗と再開」を移した。移す前の章と `diff` で比べ、違いが見出しの番号と階層だけであることを確かめた。
- `docs-structure-guide` には、採用条件・レイアウト・プロダクト文書の配置・設定などの分担・文書サイトと配布物の分担を残し、新しいガイドへの参照を足した。
- 移した章を指す参照を、`branch-workflow-guide`・`exec-operation-guide`・`exec-worktree-guide`・`specdojo-config-reference`・`release-v0-3-0-migration-guide` と、全体概要ガイドの本文で直した。
- 全体概要ガイドの `目的別の次の読み物`、文書サイトのサイドバー、`dct-framework-docs.yaml` に新しいガイドを載せた。

### 5.2. 章を分けた理由

| 章                    | 扱い | 理由                                                                                                                      |
| --------------------- | ---- | ------------------------------------------------------------------------------------------------------------------------- |
| 現行実装の境界        | 移す | worktree の隔離、統合、commit の範囲、扱わない操作など、exec を実行するときの動作を述べており、文書の配置を述べていない   |
| 設定・hook・CI の分担 | 残す | 設定・名簿・hook・CI をどちらのリポジトリに置くかを述べており、構成を決めるときに読む。再開の手順は新しいガイドを参照する |

### 5.3. 直さなかった参照

- `command-reference`、標準、設計書、`src`、テストを検索し、移した章を指す参照は無かった。`docs-structure-guide` への残りの参照は、文書の分類・配置・命名・別リポジトリ構成の定義を指すため変えていない。
- 過去の個票と実行記録は履歴のため変えていない。

### 5.4. CHANGELOG に書く事項

- 区分: Changed（文書）
- 文案: 複数リポジトリの運用ガイド（`multi-repository-guide`）を新設し、ドキュメント構成ガイドの「別リポジトリ構成」から、現行実装の境界、`Refs:` と result による追跡、worktree と統合の順序、統合の失敗と再開を移しました。規則と手順は変わりません（PJR-KXR4）。

### 5.5. 残課題

- 新しいガイドの採点と、実際の実行での確かめはオーケストレーターが行う。

## 6. 関連ドキュメント

- [[specdojo:docs-structure-guide|ドキュメント構成ガイド]]
- [[specdojo:guide-authoring-standard|Guide 記述標準]]
- [[prj-0001:dct-framework-docs|成果物カタログ（ガイドと標準）]]
- `specdojo:multi-repository-guide`（この項目で作成）
