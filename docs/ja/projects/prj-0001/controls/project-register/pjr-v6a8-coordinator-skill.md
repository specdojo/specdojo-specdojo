---
specdojo:
  id: prj-0001:pjr-v6a8-coordinator-skill
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-13T12:05:03Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-13T14:11:28Z"
  conclusion: 統括の skill の本文・claude と codex の権限設定の案・運用メモの雛形を templates/coordinator/ に作り、対話型オーケストレーターの本文に足す文の案（予約名・plan approve の記録）を対応結果に書いた（cli feature/coordinator）。.agents/skills への配置と本文への反映は保護された設定のため利用者の承認のもと行う
  derived_from:
    - PJR-FRTY
  depends_on:
    - PJR-4H83
---

# PJR-V6A8 統括の本文（skill）と agent の設定を作る

## 1. 概要

統括オーケストレーターの skill と、書き込みと Bash を絞る agent の設定の案、運用メモを作る

## 2. 入力

- 設計の正本: cli の feature/coordinator の specdojo:coordinator-orchestrator-guide（PJR-PFC7）の「子の todo の分け方の案」の 5 番。cli の変更は --integration-branch cli=feature/coordinator で統合する

## 3. 完了条件

- 統括オーケストレーターの skill の本文の案（`coordinator-orchestrator` が何をどの順で行うか: `coordinator collect` を読む → 期限・優先度・依存・epic の `due_on`・`sch-milestones.yaml` から 1 日分を選ぶ → `plan draft` の `--input` の YAML を書く → 利用者に計画を示して承認を求める → 承認後に `coordinator grant` → 翌朝の `collect` で結果を読む。許さない操作と上限。困ったときに question を起票する先）が、cli の `templates/` 配下の配布の雛形として新しく作られている。保護された設定（`.agents/skills/`・`.claude/` など）の中には置かない。
- 統括の agent の設定の案（書き込みを統括の project の `base_path` に限る、`git push`・`guarded-push`・`git tag`・`npm publish`・`register close`・`coordinator plan approve` を Bash で拒否する）が、配布の雛形または設計の文書に書かれている。各環境（claude・codex など）でどう表すかを示している。
- 対話型のオーケストレーターの本文に足す文の案（会話で利用者が承認した計画を `coordinator plan approve --by <人>` で記録する、予約名 `coordinator-orchestrator` の説明。PJR-GZHN の対応結果の文案を含む）が、個票の対応結果と報告の `handoff` に書かれている。本文と各環境のラッパーは保護された設定を含むため executor は変えない。
- 統括の運用メモの雛形（`playbook scaffold` の形に合わせる）がある。
- 設計の文書の「子の todo の分け方」と本文の該当の節が、作ったものに合わせて直されている。
- 親の検証（`npm test` を含む）が通る。`CHANGELOG.md` は変えず、対応結果に区分と行の文案を書く。

## 4. 作業内容

| No  | 作業                                                      | 担当 | 状態 | メモ                                                                                     |
| --- | --------------------------------------------------------- | ---- | ---- | ---------------------------------------------------------------------------------------- |
| 1   | 統括の skill の本文の案を `templates/coordinator/` に作る | DEV  | done | `skills/coordinator-orchestrator/SKILL.md`                                               |
| 2   | 統括の agent の設定の案（claude・codex）を作る            | DEV  | done | `claude/settings.coordinator.json`・`codex/coordinator.rules`・README に環境ごとの表し方 |
| 3   | 運用メモの雛形を作る                                      | DEV  | done | `pm-coordinator-playbook-template.md`（`playbook scaffold` の章立て）                    |
| 4   | 設計の文書の該当の節を直す                                | DEV  | done | 子の todo の 5 番、上限の節、許さない操作の節                                            |
| 5   | 親の検証（`npm test` など）                               | DEV  | open | executor では実行しない。親 runner が実行する                                            |

## 5. 対応結果

実施内容（cli の `feature/coordinator` で統合する）:

- `templates/coordinator/` に配布の雛形を新設した（保護された設定の外。`config scaffold` の自動コピー対象ではなく、人が配置する）。
  - `skills/coordinator-orchestrator/SKILL.md`: 読む（`collect`）→ 期限・優先度・依存・epic の `due_on`・`sch-milestones.yaml` から選ぶ → `plan draft --input` → 利用者の承認 → `grant` → 翌朝の `collect`。許さない操作と上限、question の起票先（統括の project）を含む。
  - `claude/settings.coordinator.json`: 書き込みを `prj-0000` の `base_path` と `tmp/` に限り、`git push`・`guarded-push`・`git tag`・`npm publish`・`register close`・`coordinator plan approve`・`exec`・`gh` を Bash で拒否。
  - `codex/coordinator.rules`: 同じ拒否を `prefix_rule` で表す。書き込みの範囲は sandbox の `writable_roots` で絞る。
  - `pm-coordinator-playbook-template.md`: 運用メモの雛形。
  - `README.md`: 配置先と環境ごとの表し方。
- 設計の文書 `coordinator-orchestrator-guide` を直した: 子の todo の 5 番に作成済みを記し、上限の節の「相手の側で上限を持たせるか」を「持たせない（本文の目安と `plan draft`・`grant` の 2 段）」と確定し、許さない操作の節に環境ごとの設定の案を足した。

`CHANGELOG.md` の区分と文案（変更しない）:

- 区分: Added
- 文案: 統括オーケストレーターの配布の雛形（skill の本文・claude と codex の権限設定の案・運用メモの雛形）を `templates/coordinator/` に追加。

対話型オーケストレーターの本文に足す文の案（本文と各環境のラッパーは保護された設定のため人が反映する）:

- `--by` の予約名の記述に（PJR-GZHN の文案）: 「`--by` の予約名には、統括オーケストレーター用の `coordinator-orchestrator` がある。許す操作は、他の project への `add`（todo・question・note）、autopilot だけの `update`、統括の project の中の epic・decision・todo の `add` と `update` に限る。`exec` の `--by` では使えない。」
- 承認の記録の文: 「統括の計画を会話で利用者が承認したときは、利用者の名簿の nickname を `--by` にして `npx specdojo coordinator plan approve --project <統括の project> --id <計画の PJR-ID> --by <人> --reason "<承認の言葉>"` で記録する。統括の agent は承認せず、`--by` に人の名前を名乗らない。」
- 予約名の説明の文: 「予約名 `coordinator-orchestrator` は、統括の project の skill `coordinator-orchestrator`（`templates/coordinator/skills/` が原本）で動く統括の主体であり、対話型オーケストレーターは自分の `--by` に使わない。」

残課題:

- 親の検証（`npm test` を含む）は親 runner が実行する。
- skill の本文の `.agents/skills/` への配置、環境ごとのラッパー、設定の `--settings` への組み込みは保護された設定のため人が行う（子の todo の 7 番）。
- 統括の `daily_issues`・`max_derivation_depth` は skill の本文の目安として書いた。実装の有無は別に確かめる。

## 6. 関連ドキュメント

- `specdojo:coordinator-orchestrator-guide`
- [[prj-0001:pjr-v6a8-coordinator-skill]]
