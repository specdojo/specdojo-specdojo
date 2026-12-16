---
specdojo:
  id: prj-0001:pjr-qqrn-grade-worktree-plan-path
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T07:58:12Z"
  derived_from:
    - PJR-SNAT
    - PJR-ABY4
  commit_type: fix
---

# PJR-QQRN grade run --worktree で、executor に渡す製品リポジトリの文書のパスが worktree から辿れず grade できない

## 1. 課題内容

PJR-SNAT で記録のパスを元の作業ツリーから数えるようにした repoRelativePath を plan の文書のパスにも使っているため、worktree の grade で ../specdojo-cli/... が worktree の隣を指し、executor が rulebook・sample を読めない。0.17.0 からの退行

## 2. 入力

- 2026-12-13 の観測: grade run --target kata --worktree（run aby4-kata-20261213、15 の型）で、executor（codex、gpt-6.1-sol）が cat ../specdojo-cli/docs/ja/specdojo/rulebooks/atc-rulebook.md を worktree（../worktrees/prj-0001-grade-aby4-kata-20261213）で流して No such file or directory になり、30 件すべてが No VIEWPOINT markers found・missing agent viewpoint・ENOENT（/workspaces/specdojo-workspace/worktrees/specdojo-cli/...）で落ちた
- 原因（orchestrator がコードで確かめた）: cli:src/grade/targets.ts の repoRelativePath は toRecordPath・toRecordRoot（PJR-SNAT、cli:src/grade/record-root.ts）で元の作業ツリーから数える。これを cli:src/grade/markdown.ts の plan の文書のパスと command-plan の一覧にも使っている。記録に残すパス（元の作業ツリーから）と、executor が読むパス（worktree から）を分ける必要がある
- 回避: --worktree を付けず --in-place で grade する（同じ日の deliverable の grade は --in-place で通った）

## 3. 影響範囲

| 観点         | 影響                                                                                            |
| ------------ | ----------------------------------------------------------------------------------------------- |
| スコープ     | `grade run --worktree` で、project のリポジトリの外（プロダクトリポジトリ）の文書を採点するとき |
| スケジュール | 0.19.0 のリリースの前に直す（2026-12-16、indie の承認）                                         |
| コスト       | 採点がすべて失敗し、agent の利用量が無駄になる（2026-12-13 は 30 件）                           |
| 品質         | 0.17.0 からの退行。`--in-place` で避けられるが、作業ツリーを分けて採点できない                  |
| 関係者       | プロダクトリポジトリの型や文書を `--worktree` で採点する利用者                                  |

## 4. 対応方針

| 項目     | 内容                                                                                                                                                                 |
| -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 原因     | 記録に残すパス（元の作業ツリーから数える）を、executor が読むパスと runner が開くパス（worktree から数える）にも使っている                                           |
| 対応策   | `repoRelativePath`（記録用）と、作業ディレクトリから数えるパスを別の関数に分け、plan の文書・rulebook・sample・関連する型のパスと、runner がファイルを開く箇所に使う |
| 依存事項 | なし                                                                                                                                                                 |
| 完了条件 | 下の一覧                                                                                                                                                             |

- `grade run --worktree` の plan に書く文書・rulebook・sample などのパスが、worktree を作業ディレクトリにして読める。プロダクトリポジトリの文書と、project のリポジトリの中の文書の両方で、plan のパスを worktree から開けることを見るテストがある。
- 記録（結果・完了条件のファイル・schema の行・ファイル名のハッシュ）に残すパスは、PJR-SNAT のとおり元の作業ツリーから数えたまま変わらない。`--worktree` と `--in-place` で記録のパスが同じことを見るテストがある。
- `src/grade/` で `repoRelativePath` を使う箇所を全部見て、記録・表示・読み取りのどれに使うかで分けている。戻り値を作業ディレクトリから開いている箇所が残っていない。分けた結果を対応結果に書く。
- 並列の採点（PJR-NBS8）でも同じに動く。`--in-place` の plan と記録の内容は変わらない。
- 直すのは cli の `src/grade/` と、その単体・統合テストだけとする。ほかを直す必要が出たら、対応結果に書いて止める。依存と `package.json` は変えない。試行のファイルを作らない。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に、不具合修正として利用者に分かる文案を書いている。
- 親の検証は executor の後に runner が流す。executor は流せなくても incomplete にせず、流していないコマンドを検証の欄に書かない。実際の agent での `grade run --worktree` の確かめは、run の後にオーケストレーターが行う。

## 5. 対応結果

_TODO_: 解決内容、確認結果、再発防止策を記載する。未解決の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
