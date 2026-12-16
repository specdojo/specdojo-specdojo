---
specdojo:
  id: prj-0001:pjr-qqrn-grade-worktree-plan-path
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T07:58:12Z"
  completed_at: "2026-12-16T14:50:48Z"
  conclusion: 作業ツリーを分けた採点で、記録のパスと開くパスを分け、プロダクトリポジトリの文書を採点できるようにした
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

### 5.1. 解決内容

記録に残すパスと、作業ディレクトリから開くパスを分けた。変更は cli の `src/grade/` と `tests/src/grade/` だけで、依存と `package.json` は変えていない。

- `repoRelativePath`: 記録・照合・表示用。従来どおり元の作業ツリーから数える。
- `workingRelativePath`（新設）: 作業ディレクトリから数える。agent に渡すパスと git に渡すパスに使う。
- `resolveRecordPath`（新設）: 記録のパスを、worktree から開ける絶対パスへ戻す。`resolveSafeMarkdownPath` も、記録のパスをこの関数で解決する。

観測した失敗のうち、plan のパスが開けない件のほかに、runner の側にも次の 3 つがあり、合わせて直した。

- 採点の反映の後に結果を読み直すとき、記録のパスを worktree から開いて `ENOENT` になる。
- 回答の検証で文書のメタ情報を読めず、`document_kinds` を持つ観点の組が plan とずれる。
- `--incomplete` で、前の失敗の状態を記録のパスで引けず、プロダクトリポジトリの文書を拾えない。

### 5.2. パスを使う箇所の分け方

| 用途                       | 箇所                                                                                                                                                                              | 使うもの                                       |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| 記録・照合                 | 結果・完了条件・失敗の状態・`run.json` の文書のパス、plan と完了条件のファイル名と ID のハッシュ、完了条件と `--kata` の結果を引くキー、`grade apply` の対象の照合、reporter plan | `repoRelativePath`                             |
| 表示                       | エラー文の文書名、翻訳用コマンドの出力、文書の種類の判定（文字列だけを見る）                                                                                                      | `repoRelativePath`                             |
| executor が読む            | executor plan の評価対象・参考資料（rulebook・sample など）・良い実例・埋め込み資料の見出し・表題                                                                                 | `workingRelativePath`                          |
| runner が開く・git に渡す  | plan ファイルのパス、反映で変えたファイル、失敗の状態のファイル、`grade list` の一覧                                                                                              | `workingRelativePath`                          |
| 記録のパスから文書を開く   | `run.ts` の採点の前後の読み取り、`apply.ts` の回答の検証、`pipeline-state.ts` の状態の照合、`command-apply.ts` の照合                                                             | `resolveSafeMarkdownPath`・`resolveRecordPath` |
| 記録のパスを経由しなくした | `markdown.ts`・`command-inspect.ts`・`command-apply.ts` の結果の読み取り                                                                                                          | 絶対パス                                       |

戻り値を作業ディレクトリからそのまま開く箇所は残っていない。reporter plan は文書を開かず、JSON の `path` が記録のパスと照合されるため、記録のパスのままにした。`--in-place` では 2 つの数え方が同じ値になり、plan と記録の内容は変わらない。

### 5.3. 確認

テストは追加したが、executor では流していない（`typecheck`・`lint-ts`・`test-unit`・`test-integration` は親の検証で流れる）。

- `run-worktree-paths.integration.test.ts`（新設）: 実際の worktree で採点し、並列 1 と 2 のそれぞれで次を見る。
  - plan に並ぶ文書が、プロダクトリポジトリと project のリポジトリの両方で、worktree から正しい実体に解決できる。
  - 結果と完了条件のファイル名と中身が、採点の時刻を除いて `--in-place` と一致する。
  - 文書の埋め込みと、失敗の後の `--incomplete` での拾い直しが worktree で動く（並列 1 だけ）。
- `record-root.test.ts`: 2 つの数え方と、記録のパスから実体へ戻す変換を見る。

実際の agent での `grade run --worktree` の確かめは、run の後にオーケストレーターが行う。

### 5.4. CHANGELOG に書く事項

- 区分: Fixed
- 文案: `grade run --worktree` で、プロダクトリポジトリの文書を採点できなくなっていた不具合（0.17.0 から）を直した。grader に渡す文書・rulebook・sample のパスと、採点の後の結果の読み取りが worktree から辿れず、すべて失敗していた。記録に残すパスは変わらない。

### 5.5. オーケストレーターの確認（2026-12-16）

- 実際の agent（`opus-review-executor`）で `grade run --worktree` を流し、cli の `opr-access-control-sample` を採点できた（pass、90 点）。plan に並ぶ 9 つのパスはすべて作業ツリーから開けた。
- cli の develop へ取り込み（`7814229`）、型検査と関係するテストが通った。

## 6. 関連ドキュメント

- [[prj-0001:pjr-snat-grade-worktree-repo-path]]: 退行の元になった、記録のパスの数え方の変更。
- [[prj-0001:pjr-aby4-kata-wave-3]]: 失敗を観測した採点。
- [[prj-0001:pjr-nbs8-grade-parallel-graders]]: 並列の採点。
