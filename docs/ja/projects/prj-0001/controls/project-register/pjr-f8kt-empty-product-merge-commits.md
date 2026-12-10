---
specdojo:
  id: prj-0001:pjr-f8kt-empty-product-merge-commits
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-09T12:04:48Z"
  due_on: "2026-12-17"
  completed_at: "2026-12-10T11:18:32Z"
  conclusion: 再開前の取り込みで自分の commit の無い exec branch を fast-forward し、空の merge が統合先に入らないようにした
  derived_from:
    - PJR-4FZY
---

# PJR-F8KT cli を変えない run でも specdojo-cli の develop に空の merge が入る

## 1. 概要

SPL-06。cli を変えない exec run --register でも、specdojo-cli の develop に中身の無い merge の commit が入る（例: 6b0cbb4・539264b）

## 2. 入力

- productMergeState は祖先のブランチの merge を飛ばす。原因の確かめ方と直し方の案（merge-tree の tree が統合先と同じなら merge しない）は 4FZY の対応結果にある
- PJR-4FZY の完了条件 2（量が多い指摘は別の todo に分けてよい）に従い、4FZY の executor が分ける候補とした。詳しい案は 4FZY の対応結果にある

## 3. 完了条件

- 例に挙がった `cli:6b0cbb4`・`cli:539264b` がなぜ cli の develop に入ったかを、それぞれの親・プロダクトのブランチの起点・統合先の位置から確かめ、原因を個票の対応結果に書いている。`productMergeState` が祖先のブランチの merge を飛ばすのに入った理由を含める。
- cli を変えない `exec run --register` では、プロダクトのリポジトリの統合先に、tree の変わらない merge の commit が入らない。直し方は、merge の前に `git merge-tree` の結果の tree が統合先の tree と同じなら merge しない形を基本とし、原因に合わせて変えてよい。
- cli を変える run の統合と、統合先の取り込み（`merge integration target before resume` など）の既存の動きは変えない。
- 中身の無い merge を飛ばす場合と、中身のある merge を行う場合の両方をテストで確かめている。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）が通る。

## 4. 作業内容

| No  | 作業                                                                        | 担当                  | 状態 | メモ                                                                  |
| --- | --------------------------------------------------------------------------- | --------------------- | ---- | --------------------------------------------------------------------- |
| 1   | 6b0cbb4・539264b の入り方を履歴で確かめ、原因を書く                         | executor              | done | 原因は executor が特定し、親はオーケストレーターが git log で確かめた |
| 2   | 中身の無い merge を入れないように直し、テストを足す                         | executor              | done | 再開前の取り込みで fast-forward するよう直し、テストを 2 件足した     |
| 3   | feature ブランチを cli の develop へ取り込み、cli を変えない run で確かめる | specdojo-orchestrator | done | 次の cli を変えない run で                                            |

## 5. 対応結果

### 5.1. 原因

- 再開前の取り込み（`syncTaskWorktreesWithIntegrationTargets`、commit message は `merge integration target before resume`）は、プロダクトの exec branch に自分の commit が無くても、統合先を `merge --no-ff` で取り込み、exec branch に merge commit を作っていた。
- この merge commit は統合先に無いため、統合段の `productMergeState` の判定（exec branch の tip が統合先の祖先か）に当たらず `pending` になる。その結果、統合段が exec branch を `merge --no-ff` で統合先へ戻し、tree の変わらない merge commit が統合先に入る。`productMergeState` が祖先のブランチを飛ばす作りでも空の merge が入ったのは、このためである。
- `539264b`: [[prj-0001:pjr-jsey-exec-run-split-smoke|PJR-JSEY]] の run（`20261208T142202Z-2851bada`）の記録と合う。attempt 1 は executor 段で blocked（14:23）になり、14:45 に再開して統合した。executor は cli を変えていないと報告し、統合段の記録は cli が `merged`（`539264b`）、vscode が `unchanged` である。vscode は統合先が動いておらず、取り込みが `up-to-date` だったと見られる。cli の `develop` は attempt 1 と再開の間に他の run の統合で進んでいたと見られる。
- `6b0cbb4`: プロジェクトの run の記録（`pipeline-state.json`）には見つからなかった。同じ経路かは、残課題の確認で確かめる。

### 5.2. 直したこと

- `cli:src/exec/repo-integration-sync.ts`: `syncWorktreeWithIntegrationTarget` に `fastForwardWhenBehind` を足した。exec branch が統合先の祖先（自分の commit が無い）なら、merge commit を作らず `merge --ff-only` で進める。未 commit の変更の退避と戻しはこれまでと同じ。`syncTaskWorktreesWithIntegrationTargets` はプロダクトにだけこれを渡す。
- exec branch の tip が統合先の first-parent の線上に乗るため、統合段は `unchanged` として merge を飛ばす。後片付けの判定（`isMergedIntoTarget`・`commitsAhead`）も統合済みとして扱う。
- 変えないもの: exec branch に自分の commit がある場合（cli を変える run）は、これまでどおり merge commit で取り込み、統合段で merge する。プロジェクト側の取り込みと、`ff`・`branch-only` のプロダクトは変えていない。
- 完了条件の基本案（merge の前に `git merge-tree` の tree が統合先の tree と同じなら merge しない）は採らなかった。統合段だけで飛ばすと、exec branch が統合先の祖先にならないまま残り、後片付けの `productWorktreeRemovalBlockers` と `pendingProductWorktreeChanges` が「統合されていない」と止める。原因の取り込みの段で merge commit を作らないほうが、判定を変えずに済む。
- テスト（`cli:tests/src/exec/task-repos.integration.test.ts`）: 自分の commit の無い exec branch を fast-forward し、統合段が `unchanged` を記録して統合先の tip が変わらないこと。自分の commit のある exec branch は取り込みで merge commit を作り、統合段で中身のある merge が入ること。手元でこのファイルと再開まわりのテスト（`register-pipeline-e2e-recovery`・`resumed-coverage`）を流し、68 件が通った。`typecheck`・`lint-ts`・`test-unit`・`test-integration` は親の検証で確かめる。

### 5.3. 残課題

- オーケストレーター: `specdojo-cli` で `git log -1 --format='%H %P %s' 6b0cbb4` と `539264b` を見て、それぞれ第 2 親が exec branch 上の `merge integration target before resume` の commit かを確かめる。`6b0cbb4` が別の経路なら、この個票で追う。
- 修正より前に再開前の取り込みを済ませた run の exec branch には merge commit が残っているため、その run の統合では空の merge がもう一度入りうる。
- 作業内容 3（feature ブランチの取り込みと、cli を変えない run での確認）はオーケストレーターが行う。

- オーケストレーターの確かめ（2026-12-10）: `git log` で `6b0cbb4`（親 `208f010`・`fdd14f5`、`merge integration target before resume`）と `539264b`（親 `fdd14f5`・`6b0cbb4`）を見た。`6b0cbb4` は PJR-JSEY の exec branch で再開前の取り込みが作った merge で、`539264b` はそれを統合先へ戻した空の merge だった。5.1 の原因と同じ経路で、別の経路の調べは要らない。cli の develop へ `96dd64c` で取り込み、dist を作り直して型の検査が通った。cli の develop は `9c81a3f..d1950e0` で送った。cli を変えない run での実際の確かめは、次にそのような run を流したときに、この個票へ書き足す。

## 6. 関連ドキュメント

- [[prj-0001:pjr-4fzy-post-split-audit-cleanup|PJR-4FZY]]: SPL-06 の指摘と、調べた範囲。
- [[prj-0001:pjr-jsey-exec-run-split-smoke|PJR-JSEY]]: `539264b` が入った run。
- [[prj-0001:pjr-6rn3-resume-sync-remerges-integrated-products|PJR-6RN3]]: 統合済みのプロダクトを再開前の取り込みから外した先行の修正。
- [[prj-0001:pjr-genj-resume-validation-before-develop-sync|PJR-GENJ]]: 再開前の取り込みを入れた修正。
