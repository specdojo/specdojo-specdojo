---
specdojo:
  id: prj-0001:pjr-snat-grade-worktree-repo-path
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-12T16:25:15Z"
  block_reason: "parent validation failed: cli:test-integration, cli:typecheck"
  derived_from:
    - PJR-P003
  commit_type: fix
---

# PJR-SNAT grade run --worktree が、プロダクトリポジトリの文書のパスを worktree の場所から数えて記録する

## 1. 課題内容

worktree で grade すると、結果と完了条件の path が ../../specdojo-cli/ の形に、schema の行が node_modules を指す形になる。完了条件のファイル名のハッシュがパスから作られるため、同じ文書 ID のファイルが 2 つでき、yaml-pages build が Duplicate document ID で止まる

## 2. 入力

- 2026-12-13 の観測: finalize-kata-20261213・finalize-deliv-20261213 などの grade（--worktree）で 37 ファイルが ../../specdojo-cli/ の path と `node_modules` の schema の行で記録された。in-place の以前の記録は ../specdojo-cli/ だった
- bes-index・sf-index・cdsd-execution の完了条件が別ハッシュのファイルとして重なり、PJR-H9JD の worktree の準備が specdojo build（yaml-pages）の Duplicate document ID で止まった
- オーケストレーターが記録を in-place の形へ戻し、古い完了条件 3 件を外して commit した（fix(grade) の commit）。CLI の直しはまだ

- 追記（2026-12-13）: in-place の grade は path を `../specdojo-cli/…`、schema の行を `node_modules/specdojo/…` への正しい深さで書く。worktree の grade は両方を worktree の場所から数え、深さがずれる。完了条件のファイル名は path の sha256 の先頭 10 桁のため、path がずれると別ファイルになる。記録は in-place の形へ直し、ファイル名も付け替えた（fix(grade) の 2 件目の commit）

## 3. 影響範囲

| 観点         | 影響   |
| ------------ | ------ |
| スコープ     | _TODO_ |
| スケジュール | _TODO_ |
| コスト       | _TODO_ |
| 品質         | _TODO_ |
| 関係者       | _TODO_ |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                                            |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | worktree の grade は、結果と完了条件の `path` と schema の行を、記録を書き戻す先（利用者の作業ツリー）ではなく worktree の場所から数えている（推定。executor がコードで確かめて対応結果に書く） |
| 対応策   | worktree の grade でも、記録の `path`・schema の行・完了条件のファイル名のハッシュを、in-place の grade と同じ基準（記録を置く作業ツリー）で決める                                              |
| 依存事項 | なし。0.17.0 に含める（indie の判断、2026-12-13）                                                                                                                                               |
| 完了条件 | 次の「完了条件」の一覧のとおり                                                                                                                                                                  |

完了条件:

- `grade run --worktree` と `--in-place` で同じ対象（project の外のプロダクトリポジトリの文書、たとえば `../specdojo-cli/...` にある型や成果物）を grade したとき、結果の `path`、完了条件の `path`、schema の行（`yaml-language-server` の `$schema`）、完了条件のファイル名（path の sha256 の先頭 10 桁）が同じになる。in-place の今の形（`path: ../specdojo-cli/...`、schema は記録の置き場から `node_modules/specdojo/docs/specdojo/schemas/v1/` への正しい相対の深さ）を正とする。
- 上を確かめるテストを足す（worktree と in-place で記録の中身とファイル名が一致すること）。project と同じリポジトリの文書を grade する場合も、今の記録の形が変わらないことをテストで確かめる。
- 原因（どのコードがどの基準でパスを数えていたか）と直し方を個票の対応結果に書く。
- 既に記録された結果・完了条件のファイルは書き換えない（prj-0001 の記録はオーケストレーターが直し済み）。
- `CHANGELOG.md` は変えない。個票の対応結果に「CHANGELOG に書く事項」の小節を作り、区分と行の文案を書く。
- 親の検証で `typecheck`・`lint-ts`・`test-unit`・`test-integration`（cli）と文書の検査が通る。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
