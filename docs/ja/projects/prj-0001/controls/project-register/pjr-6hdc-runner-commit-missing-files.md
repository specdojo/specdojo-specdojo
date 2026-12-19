---
specdojo:
  id: prj-0001:pjr-6hdc-runner-commit-missing-files
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-18T22:58:16Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-19T01:03:56Z"
  conclusion: 統合の commit に commit-targets が入らなかったとき（空の commit を含む）は success にせず waiting で止め、入らなかったファイルを block_reason に書く。生成のスクリプトに --stage を足し、plan の共通規約に写しではなく正本を直すことを足した。lefthook.yml の反映は indie の承認待ち（対応結果 5.2）。
  derived_from:
    - PJR-E360
---

# PJR-6HDC run が、commit に入らなかった変更を見つけて止まるようにし、生成した写しを commit に入れる

## 1. 概要

PJR-E360 の直し。統合の commit に executor の変更が入らなかった（commit の hook が戻した）ときに success にせず止める。cli の hook が生成した skill の写しを commit に入れ、写しだけを直すと消えることを executor に知らせる。

## 2. 入力

- 版の計画（indie、2026-12-19）: 0.19.0 に含める。期限は 12/24。完了条件は indie が承認した（2026-12-19）。

## 3. 完了条件

- `exec run` の統合で、commit-targets に挙げた（executor が変えた）ファイルのうち、統合した commit に入らなかったものがあれば、run を success にせず `waiting` で止め、`block_reason` に入らなかったファイルと、commit の hook が戻した見込みであることを書く。
- 変更が全部消えて commit が空になったときも同じく止める。commit-targets が空で、変更が無いことが正しい run（調べるだけの run など）は今までどおり success にする。
- cli の pre-commit の `orchestrator-sync` が作り直した写し（`templates/agent-skills/**` など）も commit に入るようにする（`stage_fixed` が写しを足さない件）。直し方（hook の glob や、生成した写しを `git add` する処理）は決めて記録する。lefthook.yml は保護された設定のため、案を個票の対応結果と報告の `handoff` に書き、反映はオーケストレーターが indie の承認のもとで行う。
- 正本が保護された設定で、写しだけを executor が直した場合（PJR-FDW3 の形）は、写しの変更が正本から作り直されて消えることを、run の前の検査か plan の注意で executor に知らせる。どちらにするかは決めて記録する。
- 単体テストを足す（commit に入らなかったファイルがあるとき・空の commit のとき・変更が無いのが正しいとき）。runner の動きを変えるため、統合の後に実際の `exec run --register` を 1 回流して確かめる（オーケストレーターが行う）。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。型検査・テスト・lint は親の検証で通す。

## 4. 作業内容

| No  | 作業                                                               | 担当               | 状態 | メモ                                                                                                  |
| --- | ------------------------------------------------------------------ | ------------------ | ---- | ----------------------------------------------------------------------------------------------------- |
| 1   | 統合の commit に入らなかった commit-targets を見つけて止める       | DEV                | done | プロダクト・プロジェクトの両方の commit。`cli:src/exec/worktree-ops-commit.ts`・`repo-integration.ts` |
| 2   | register の run で入らなかったファイルを全部 `block_reason` に残す | DEV                | done | `cli:src/exec/run/register-finalize.ts`。既定の 200 文字で切らず 4000 文字まで残す                    |
| 3   | 生成のスクリプトに、作り直した写しを stage する `--stage` を足す   | DEV                | done | `cli:tools/generate-orchestrator-wrappers.mjs`                                                        |
| 4   | cli の `lefthook.yml` の `orchestrator-sync` に `--stage` を渡す   | オーケストレーター | open | 保護された設定のため executor は変えない。案は対応結果。indie の承認のもとで反映する                  |
| 5   | 写しだけを直すと消えることを executor に知らせる                   | DEV                | done | plan の注意に決めた。edit の共通規約の要点（`xep-common-conventions-template.md`）に 1 行足した       |
| 6   | 運用ガイドに止まる条件と再開の仕方を書く                           | DEV                | done | `cli:docs/ja/specdojo/guides/exec-operation-guide.md`                                                 |
| 7   | 単体テストを足す                                                   | DEV                | done | 入らなかったとき・空の commit・変更が無いのが正しいとき・`--stage`。実行は親の検証で行う              |
| 8   | 統合の後に実際の `exec run --register` を 1 回流して確かめる       | オーケストレーター | open | executor からは実 run を起こせない。統合の後にオーケストレーターが行う                                |
| 9   | CHANGELOG に書く事項の文案を書く                                   | DEV                | done | 対応結果に書いた。`CHANGELOG.md` は変えていない                                                       |

## 5. 対応結果

### 5.1. 実施内容

- 統合の commit の前の HEAD を控え、commit と hook の後の安定化（amend）を終えた HEAD との差分に、commit-targets のファイルが全部入ったかを確かめる。入らなかったものがあれば `CommitTargetsMissingError` を投げ、run を success にせず `waiting` で止める。プロダクトリポジトリの commit（`commitProductWorktree`）とプロジェクトの commit（`commitWorktreeChanges` と非同期版）の両方に入れた。
- `block_reason` と `integrate.log` には、入らなかったファイルの件数と全パス、commit が空になったときは `(the commit is empty)`、commit の hook が戻した見込みであること（正本から写しを作り直す生成など、写しではなく正本を直すこと）を書く。プロダクトの場合は先頭にリポジトリ名を付ける。register の run では、ファイル名が既定の 200 文字で切れないよう、commit 対象外の変更（`UncommittedChangesError`）と同じく 4000 文字まで残す。
- commit-targets が空の run は、commit の前に今までどおり success で返るため、変更が無いことが正しい run の動きは変わらない。
- 写しの stage（直し方の決定）: lefthook の `stage_fixed` は stage 済みのファイルしか足し直さないため、生成のスクリプト側で作り直した写しを `git add` する。`tools/generate-orchestrator-wrappers.mjs` に `--stage` を足し、作り直したファイル（消した古い写しを含む）だけを stage する。pre-commit の中では git が渡す `GIT_INDEX_FILE`（pathspec の commit の一時 index）へ足すため、環境変数はそのまま渡す。hook の glob を広げる案は、写しを stage する手段にならないため採らなかった。
- executor への知らせ（決定）: run の前の検査ではなく plan の注意にした。生成された写しかどうかはリポジトリごとの hook の作りで決まり、run の前に一般の規則で見分けられない一方、plan の注意は全 project の edit の plan に届くため。edit の共通規約の要点に「生成された写しは直さず正本を直す。写しだけを直すと commit の時に戻って消え、run は統合で止まる。正本が保護された設定なら、写しも直さず案を申し送り（pipeline では報告の `handoff`）に書く」を足した。見落としたときは今回の検出が統合で止める。
- 運用ガイドの統合段の説明に、止まる条件と、統合段だけでなく `--resume-note` で正本の直しを指示して executor から再開することを書いた。
- 単体テスト: `cli:tests/src/exec/commit-targets-missing.test.ts` を足した（写しを正本から作り直して stage し直す pre-commit hook を置いた一時リポジトリで、全部戻って空の commit になるとき・一部が入らないとき・全部入るとき・変更が無いのが正しいとき）。`cli:tests/tools/validate-orchestrator-sync.test.ts` に `--stage` の有無と `git add` の失敗のテストを足した。テストの実行は executor の sandbox で許されず、親の検証（`cli:test-unit` ほか）で行う。

### 5.2. 残課題（保護された設定の変更案）

cli の `lefthook.yml` は保護された設定のため変えていない。オーケストレーターが indie の承認のもとで、`orchestrator-sync` の `run` を次のように変える。

```yaml
orchestrator-sync:
  glob: "（今のまま）"
  run: npm run orchestrator:sync -- --stage
  stage_fixed: true
```

- `parallel: true` のため、`format`・`markdown` の `stage_fixed` と同時に `git add` が走り `index.lock` で失敗することがありうる。今の `stage_fixed` 同士でも同じ形のため、反映の後の commit で起きないかを見る。
- 反映の後、正本だけを直して commit し、写しが同じ commit に入ることを確かめる（PJR-E360 の入力にある cli fe841a9 の別 commit が要らなくなる）。
- 統合の後に、実際の `exec run --register` を 1 回流して、変更の入る run が success になることを確かめる。止まる側は単体テストで確かめる。

止まった run の扱い: 検出の時点で exec ブランチには変更の欠けた commit が残る（調べるために戻さない）。統合段だけを再開すると、worktree に変更が無いため検出を通らずにその commit を統合する。executor から正本の直しで再開するか、`--force-restart` でやり直す。

### 5.3. CHANGELOG に書く事項

- 修正: `exec run` の統合で、commit の hook が変更を戻して commit-targets のファイルが commit に入らなかったとき（commit が空になったときを含む）、success にせず `waiting` で止め、`block_reason` に入らなかったファイルと hook が戻した見込みであることを書くようにした。
- 変更: edit の plan の共通規約に、生成された写しは直さず正本を直すことを足した。

## 6. 関連ドキュメント

- [[prj-0001:pjr-index|プロジェクト登録簿]]
- 発端: [[prj-0001:pjr-e360-runner-empty-commit-success|PJR-E360]]、[[prj-0001:pjr-fdw3-skills-lessons-0-19|PJR-FDW3]]
- 影響先: [[specdojo:exec-operation-guide|exec 運用ガイド]]（統合段の説明）
