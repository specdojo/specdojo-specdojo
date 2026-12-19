---
specdojo:
  id: prj-0001:pjr-01h2-local-config-worktree-undeclared-project
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: open
  priority: high
  registered_at: "2026-12-19T14:38:38Z"
  derived_from:
    - prj-0002:PJR-KF5F
---

# PJR-01H2 worktree の project で、元のチェックアウトの手元設定が宣言していない project を持つと設定の読み込みが止まる

## 1. 課題内容

specdojo-prj-0002（specdojo-specdojo の worktree）で register changes・doctor の移行のお知らせが、specdojo-specdojo の手元設定の projects.prj-0001 を『宣言されていない project』として拒み止まる。0.19.0 でも同じ。

## 2. 入力

- 現象（2026-12-19、0.18.0）: specdojo-prj-0002 で npx specdojo register changes --project prj-0002 と doctor の notices が『Invalid .specdojo/specdojo.local.config.json (/workspaces/specdojo-workspace/specdojo-specdojo/.specdojo/specdojo.local.config.json): projects.prj-0001: project is not declared in .specdojo/specdojo.config.json』で止まる。
- きっかけ: specdojo-specdojo の手元設定に 12/19 13:04、projects.prj-0001.repos（lp → ../specdojo-lp）が足された。prj-0002 の共有設定には projects.prj-0001 が無い（`external_projects` の prj-0001 だけ）。
- 原因の見立て: dist/shared/local-config.js の resolveLocalConfigFiles は、linked worktree で `SPECDOJO_LOCAL_CONFIG` が無いと元のチェックアウトの手元設定を必ず読み、その projects をこの worktree の共有設定と照らして拒む。0.19.0 の同じ関数も同じ（worktree 自身の手元設定は上に重ねるだけ）。
- 回避: `SPECDOJO_LOCAL_CONFIG=none` を付けると読める（prj-0002 は手元設定を使わないため影響なし）。prj-0002 のオーケストレーターは直るまでこれで動かす。
- 直し方の候補（prj-0001 で決める）: (a) 元のチェックアウトから引き継いだ手元設定では、この worktree の共有設定に無い project を誤りにせず読み飛ばす、(b) 別の project の統合ブランチを持つ worktree では元の手元設定を読まない、(c) 手元設定の側で回避する。担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-19、specdojo-orchestrator）: 優先度の案は high（今は high）。理由: 受け付ける（indie、2026-12-19）。直し方は (a) 引き継いだ手元設定で、この worktree の共有設定に無い project を誤りにせず読み飛ばす、を 0.19.1 で出す。当座は specdojo-specdojo の手元設定から lp の repos を外し、prj-0002 は環境変数なしで読めることを確かめた。

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容   |
| -------- | ------ |
| 原因     | _TODO_ |
| 対応策   | _TODO_ |
| 依存事項 | _TODO_ |
| 完了条件 | _TODO_ |

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
