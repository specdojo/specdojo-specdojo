---
specdojo:
  id: prj-0001:pjr-01h2-local-config-worktree-undeclared-project
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  registered_at: "2026-12-19T14:38:38Z"
  completed_at: "2026-12-20T07:58:01Z"
  conclusion: worktree が引き継いだ手元設定の宣言の無い project を読み飛ばすようにし、prj-0002 の register changes と doctor が止まらないことを確かめた。0.19.1 に含める。
  derived_from:
    - prj-0002:PJR-KF5F
  commit_type: fix
  commit_scope: config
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

原因は `src/shared/local-config.ts` の検査が、linked worktree が元のチェックアウトから引き継いだ手元設定（`source: "main"`）も、その worktree の共有設定に無い project を `project is not declared` の誤りにすること。直し方は (a)（indie、2026-12-19）。次を完了条件とする。

- linked worktree で元のチェックアウトから引き継いだ手元設定に、その worktree の共有設定に無い project があるときは、誤りにせずその project の分だけを読み飛ばしている。共有設定にある project は今までどおり検査する。
- 元のチェックアウト自身で読む手元設定、worktree の中に置いた手元設定、`SPECDOJO_LOCAL_CONFIG` で渡した手元設定は、今までどおり宣言の無い project を誤りにする。
- 単体テストを足している: 共有設定に prj-X が無い linked worktree と prj-X を持つ元の手元設定の組で読み込みが通り prj-X が使われない、同じ手元設定を元のチェックアウトで読むと誤りになる、worktree の中の手元設定に宣言の無い project があると誤りになる。型検査・テスト・lint は親の検証で通す。
- `docs/ja/specdojo/references/specdojo-config-reference.md` の手元設定の説明に、引き継いだ手元設定の扱いを書いている。
- specdojo-specdojo で lp の `repos` を戻した手元設定のまま、specdojo-prj-0002 の `register changes` と `doctor` が止まらないことを確かめている（担い手はオーケストレーター、統合の後）。
- `CHANGELOG.md`・依存・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に「不具合修正」の文案を書く。
- 直すのは `src/shared/local-config.ts`（と、読み飛ばしを伝えるために要る呼び出し側）・そのテスト・上の文書だけとする。ほかを直す必要が出たら、対応結果に書いて止める。

## 5. 対応結果

- 解決内容: cli の `src/shared/local-config.ts` で、linked worktree が主の作業ツリーから引き継いだ手元設定の層に `inherited: true` を付け（`readLocalConfigs`）、`applyLocalConfigs` は引き継いだ層で共有設定に無い project をエラーにせず読み飛ばす。主の作業ツリー自身・worktree 内・`SPECDOJO_LOCAL_CONFIG` の手元設定は従来どおりエラー。
- 追加したもの: `tests/src/shared/local-config.test.ts` に 3 件（linked worktree で読み飛ばす、主の作業ツリーで誤り、worktree 内の手元設定で誤り）。`docs/ja/specdojo/references/specdojo-config-reference.md` に引き継いだ手元設定の扱いを追記。
- 確認結果: 対象のテストファイル 31 件が通る。型検査・lint・全体テストは親の検証で通す。specdojo-specdojo で lp の `repos` を戻した手元設定のまま specdojo-prj-0002 の `register changes`・`doctor` が止まらないことの確認は、統合後にオーケストレーターが行う。
- CHANGELOG に書く事項（不具合修正）: linked worktree が主の作業ツリーから引き継いだ手元設定に、その worktree の共有設定が宣言していない project があると設定の読み込みが止まる問題を修正した。該当 project の分だけを読み飛ばす。

オーケストレーターの確かめ（2026-12-20）: cli の feature/prj-0001/local-config-inherited-projects（6efda0e）を別の worktree で build し、specdojo-specdojo の手元設定に lp の repos（projects.prj-0001）を戻したまま specdojo-prj-0002 で流した。develop の版は projects.prj-0001 が宣言されていないとして止まり、直した版は register changes --project prj-0002 と doctor が止まらなかった。元のチェックアウトでも直した版で設定が読めた。確かめの後、手元設定は version だけに戻した。

## 6. 関連ドキュメント

- [[specdojo:specdojo-config-reference]]
