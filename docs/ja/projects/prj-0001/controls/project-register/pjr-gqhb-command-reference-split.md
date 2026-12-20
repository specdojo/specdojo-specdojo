---
specdojo:
  id: prj-0001:pjr-gqhb-command-reference-split
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  owner: DEV
  registered_at: "2026-12-20T01:48:05Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T02:38:51Z"
  conclusion: コマンドリファレンスを入口と群ごとの 6 ファイルに分け、122 か所の参照・テスト・文書サイトのメニューを付け替えた。本文の欠けは無い。
---

# PJR-GQHB コマンドリファレンスを入口と群ごとのファイルに分ける

## 1. 概要

1 ファイルで約 445KB のコマンドリファレンスを、入口（id は変えない）とコマンドの群ごとの 6 ファイルに分ける。中身の文は変えずに章を移し、ほかの文書のリンク、テスト、文書サイトのメニューを付け替える。

## 2. 入力

- indie の提案（2026-12-20）: コマンドリファレンスが約 445KB・2,943 行の 1 ファイルで、「`catalog validate` は、…」の形の段落が 98 か所あり見出しが無い。分けて、サブコマンドごとに見出しを立てて読みやすくする。
- 安定度の区分の章は PJR-XRD5 も触るため、この項目と XRD5 を並べて流さない。
- 見出しの整理は、この項目の後に群ごとの 4 項目で行う。

## 3. 完了条件

- specdojo-cli の `docs/ja/specdojo/references/command-reference.md` を、入口とコマンドの群ごとのファイルに分ける。入口は id `specdojo:command-reference` のまま残し、共通オプション、安定度の区分、コマンドの一覧（どのファイルに書いてあるか）を置く。
- 群ごとのファイルは次の 6 つを基本とする。導入と設定（init・config・project・kata・update・devcontainer）、成果物と計画（catalog・deliverable・schedule・timeline・index・watch・build・trace・test-docs）、register、exec（exec・exec worktree・job・routine・agent）、grade、オーケストレーター（orchestrator・coordinator・git）。ファイル名と id は `command-reference-<群>` の形にし、決めた名前と理由を個票の対応結果に書く。
- 章の中身の文は変えず、そのまま移す。章番号は各ファイルで 1 から振り直す。関連ガイドの章は、入口と各ファイルに必要な分だけ置く。
- ほかの文書（cli の docs、specdojo-specdojo の docs、skill・agent の定義の写しを除く）から `command-reference` を指す wikilink と「の「…」」の章の名前での参照を、移した先のファイルに付け替える。付け替えた件数を対応結果に書く。保護された設定（agent の定義・skill の写しなど）に参照があれば直さず、直す案を対応結果に書く。
- command-reference を読むテスト（`tests/src/shared/command-stability.test.ts`、`tests/src/trace/specs-sample.test.ts`）を、分けた後のファイルで通るように直す。
- 文書サイトのメニュー（`packages/docs-site/.vitepress/sidebar-config.ts`）のリファレンスに、入口と群ごとのファイルを並べる。
- 検査: cli で `npm run typecheck`、`npm run lint:ts`、`npm run lint:md`、`npm run lint:fm`、`npm run check:kata-column` を通し、`npm test` と `npm run docs:build` は親の検証とオーケストレーターの確かめで通す。分ける前と後で、本文の行（見出しと関連ガイドの章を除く）が欠けていないことを確かめる方法を決めて、結果を対応結果に書く。
- CHANGELOG は変えない。個票の対応結果の「CHANGELOG に書く事項」の小節に、区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                                     | 担当 | 状態 | メモ                                                                                                                                                                           |
| --- | ------------------------------------------------------------------------ | ---- | ---- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | 群の名前と章の割り当てを決め、入口と 6 ファイルに分ける                  | DEV  | done | 章の範囲は元の 28〜2930 行を切れ目なく割り当て、見出しの番号だけを振り直した                                                                                                   |
| 2   | 入口に「コマンドの一覧」と関連ガイドを置き、各ファイルに関連ガイドを置く | DEV  | done | 関連ガイドは群に関わる行だけを置いた                                                                                                                                           |
| 3   | 本文の行が欠けていないことを確かめる                                     | DEV  | done | 方法と結果は対応結果に書いた                                                                                                                                                   |
| 4   | ほかの文書の wikilink・章名の参照を付け替える                            | DEV  | done | 47 ファイル・122 か所                                                                                                                                                          |
| 5   | テストと文書サイトのメニューを直す                                       | DEV  | done | `specs-sample.test.ts` を直し、`sidebar-config.test.ts` にメニューの確かめを足した                                                                                             |
| 6   | 検査を流す                                                               | DEV  | done | `check:kata-column` と整形は executor で通した。`typecheck`・`lint:ts`・`lint:md`・`lint:fm`・`npm test` は親の検証で流す。`npm run docs:build` はオーケストレーターが確かめる |
| 7   | CHANGELOG の文案を書く                                                   | DEV  | done | 「CHANGELOG に書く事項」に書いた                                                                                                                                               |

## 5. 対応結果

specdojo-cli の `docs/ja/specdojo/references/command-reference.md` を、入口と群ごとの 6 ファイルに分けた。

| ファイル                            | id                                        | 入れた章                                                                                       |
| ----------------------------------- | ----------------------------------------- | ---------------------------------------------------------------------------------------------- |
| `command-reference.md`（入口）      | `specdojo:command-reference`              | 共通オプション（保存先の確認・運用メモの雛形・安定度の区分を含む）、コマンドの一覧、関連ガイド |
| `command-reference-setup.md`        | `specdojo:command-reference-setup`        | init / config / project（kata・doctor を含む）、update（notice を含む）、devcontainer          |
| `command-reference-deliverables.md` | `specdojo:command-reference-deliverables` | catalog / deliverable、schedule、timeline、index、watch / build、trace、test-docs              |
| `command-reference-register.md`     | `specdojo:command-reference-register`     | register                                                                                       |
| `command-reference-exec.md`         | `specdojo:command-reference-exec`         | exec、exec worktree、job、routine、agent                                                       |
| `command-reference-grade.md`        | `specdojo:command-reference-grade`        | grade                                                                                          |
| `command-reference-orchestrator.md` | `specdojo:command-reference-orchestrator` | orchestrator、coordinator、git（guarded-push を含む）                                          |

- 名前の理由: register・exec・grade・orchestrator は群の中心のコマンド名をそのまま使った。導入と設定は `init` などのコマンド名と重ならない `setup` にした。成果物と計画は、文書の言葉の「成果物」（deliverable）に合わせて `deliverables` にした。`deliverable` コマンドそのものと見分けるため複数形にした。
- 入口に残したもの: `where` と `playbook scaffold` は「共通オプション」の小節のため入口に残した。安定度の区分は PJR-XRD5 も触るため、中身を変えずに入口に残した。
- 各ファイルの H1 は「CLIコマンドリファレンス（群）」の形にし、frontmatter に `part_of: [specdojo:command-reference]` を置いた。
- 本文で直したのは、別のファイルへ移った章を指す 4 か所だけ。入口の「移行のお知らせ（notice）」、register の「orchestrator」と「本書の `routine`」、exec の表の「grade」に、移した先のファイルへの wikilink を足した。
- 付け替え: ほかの文書の参照を 47 ファイル・122 か所付け替えた（cli の docs 46 ファイル、specdojo-specdojo の `pm-orchestrator-playbook.md` 1 ファイル）。アンカー付きの参照（`#7-exec` など）は移した先の番号（`command-reference-exec#1-exec` など）に直した。特定の章を指さない参照と、入口に残した「共通オプション」「保存先の確認（where）」への参照は入口のまま残した。
- 保護された設定の参照: cli の `templates/*/orchestrator.md`・`templates/claude/agents/`・`templates/codex/agents/`・`templates/opencode/agents/`・`templates/agent-skills/specdojo-onboarding/SKILL.md` と、それぞれの写し（`.claude/agents/` など）は `docs/ja/specdojo/references/command-reference.md` のパスを指す。入口は同じパスに残るため直さなくても読める。直す案: 「詳細は `docs/ja/specdojo/references/command-reference.md`（コマンドの一覧から群ごとのファイルへ進む）」のように、入口から群のファイルへ進むことを書き足す。
- `src/shared/markdownlint-scaffold.ts` の案内文のパスを、CLI2 の配置が移った `command-reference-setup.md` に直した。
- テスト: `tests/src/trace/specs-sample.test.ts` は `command-reference-deliverables.md` の「6.1. trace specs」を読むように直した。`tests/src/shared/command-stability.test.ts` は入口の「1.3. 安定度の区分」から次の「## 2.」までを読むため、そのままで通る（直していない）。`tests/packages/docs-site/sidebar-config.test.ts` に、入口と群のファイルがすべてメニューに H1 の表示名で並ぶことの確かめを足した。
- 文書サイトのメニュー: `packages/docs-site/.vitepress/sidebar-config.ts` のリファレンスに、入口の後へ群の 6 ファイルを並べた。
- 本文の行の確かめ方: 分ける前のファイルを写しておき、章ごとの行の範囲（元の 28〜2930 行を 16 の範囲に切れ目なく分けたもの）から見出しの行（`##`〜`####` で番号の付く行）を除いた本文を、移した先の順に並べた。分けた後の各ファイルも、frontmatter・H1・導入文と関連ガイドの章を除き、見出しの行を除いた本文を取り出し、ファイルごとに `diff` で比べた。分けた直後は 7 ファイルとも差がなく、行数も 2,839 行で一致した。整形の後にもう一度比べ、差は上の 4 か所の付け替えと、そのうち表のセルの付け替えで列の幅がそろえ直された 1 つの表だけだった。
- 残り: 群の 6 ファイルは成果物カタログ（`dct-framework-docs.yaml`）に載っていない。grade の対象にするなら、入口の行にならって 6 行を足す。見出しの整理は後続の群ごとの 4 項目で行う。

### 5.1. CHANGELOG に書く事項

- 区分: 変更
- 行の文案: CLI コマンドリファレンスを、入口（`command-reference`）とコマンドの群ごとの 6 ファイル（導入と設定・成果物と計画・register・exec・grade・オーケストレーター）に分けました。入口の「コマンドの一覧」から、各コマンドの説明のあるファイルへ進めます（PJR-GQHB）。

オーケストレーターの確かめ（2026-12-20）: develop に取り込み、分ける前と後で本文の行を比べた（空行・見出し・frontmatter を除き、表の区切りと空白を正規化）。違いは 4 行で、どれも別のファイルへ移った章へのリンクの付け替えだった。develop で command-stability・command-shape のテスト 13 件が通り、文書サイトのビルドが成功（dead link 0 件、7 ページを生成）。保護された設定の参照の直す案は利用者の承認待ちとして残す（入口のパスは残るため読める）。

## 6. 関連ドキュメント

- [[specdojo:command-reference|CLIコマンドリファレンス]]
- [[specdojo:command-reference-setup|CLIコマンドリファレンス（導入と設定）]]
- [[specdojo:command-reference-deliverables|CLIコマンドリファレンス（成果物と計画）]]
- [[specdojo:command-reference-register|CLIコマンドリファレンス（register）]]
- [[specdojo:command-reference-exec|CLIコマンドリファレンス（exec）]]
- [[specdojo:command-reference-grade|CLIコマンドリファレンス（grade）]]
- [[specdojo:command-reference-orchestrator|CLIコマンドリファレンス（オーケストレーター）]]
