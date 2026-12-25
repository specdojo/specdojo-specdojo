---
specdojo:
  id: prj-0001:xer-pjr-j99h-20261225t031650z-a6d513bc
  type: exec-result
  task_id: PJR-J99H
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-J99H/20261225T031650Z-a6d513bc/plan.md
  started_at: "2026-12-25T03:17:00.999Z"
  completed_at: "2026-12-25T03:32:12.360Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: routine からの Job の例の実行と exec queue の例の実行"
---

# Edit Result

## 1. 実施内容

- 8 文書の 40 件の指摘を照合した。内訳は、当たるもの 29 件、一部だけ当たるもの 7 件、外れるもの 4 件である。
- 当たる指摘を、`cli` の 8 文書の日本語版と英語版、計 16 ファイルで直した。
- 指摘ごとの判定の表、判断が要るもの 6 件、`CHANGELOG` の文案は、個票 PJR-J99H の対応結果に記載した。
- 親の runner が実行した検査のうち、適用されたものはすべて成功し、残りは変更種別により非適用だった。executor の確認では、英訳の stale は 0 件で、`exec-config-guide` の名簿の例と `quick-start-guide` の Job の例は schema の検証に通った。

## 2. 変更ファイル

- `cli:docs/en/specdojo/guides/coordinator-orchestrator-guide.md`: 日本語版の直しに対応する英語版を更新した。
- `cli:docs/en/specdojo/guides/exec-config-guide.md`: 日本語版の直しに対応する英語版を更新した。
- `cli:docs/en/specdojo/guides/exec-operation-guide.md`: 日本語版の直しに対応する英語版を更新した。
- `cli:docs/en/specdojo/guides/multi-repository-guide.md`: 日本語版の直しに対応する英語版を更新した。
- `cli:docs/en/specdojo/guides/plan-result-lifecycle-guide.md`: 日本語版の直しに対応する英語版を更新した。
- `cli:docs/en/specdojo/guides/quick-start-guide.md`: 日本語版の直しに対応する英語版を更新した。
- `cli:docs/en/specdojo/guides/specdojo-overview-guide.md`: 日本語版の直しに対応する英語版を更新した。
- `cli:docs/en/specdojo/references/command-reference-setup.md`: 日本語版の直しに対応する英語版を更新した。
- `cli:docs/ja/specdojo/guides/coordinator-orchestrator-guide.md`: 統括の配置状況、移行手順、`orchestrator attach` の扱いに関する指摘を照合し、当たるものを直した。`orchestrator attach` の別ガイドへの分割は判断事項として残した。
- `cli:docs/ja/specdojo/guides/exec-config-guide.md`: 名簿の member の例、pipeline の構成例、配る skill の列挙などの指摘を照合し、当たるものを直した。6.1 と 6.2 の名簿の例は `agent-members.schema.yaml` の検証に通った。判定・停止・再開の分割は判断事項として残した。
- `cli:docs/ja/specdojo/guides/exec-operation-guide.md`: 再開・中断の説明、queue の後続の実行条件、長い段落の整理などの指摘を照合し、当たるものを直した。approach と kata の手順の分割は判断事項として残し、「register実行の再開」と実装の食い違いは本文を変えていない。
- `cli:docs/ja/specdojo/guides/multi-repository-guide.md`: プロジェクト側を統合する前の確認手順が、runner の自動統合と合うかという指摘を照合し、当たるものを直した。
- `cli:docs/ja/specdojo/guides/plan-result-lifecycle-guide.md`: `repos` の成果物の `targets` の扱いや、記録の移行の説明に関する指摘を照合し、当たるものを直した。移行の説明の分割と章の位置は判断事項として残した。
- `cli:docs/ja/specdojo/guides/quick-start-guide.md`: `register close`、個票の章名、初期構成の図、routine と Job の説明などの指摘を照合し、当たるものを直した。Job の例は `job.schema.yaml` の検証に通り、抽出の確かめ方の `--dry-run` の例はこの project で動いた。
- `cli:docs/ja/specdojo/guides/specdojo-overview-guide.md`: build の案内するコマンド、説明の重複、目的別一覧の漏れに関する指摘を照合し、当たるものを直した。
- `cli:docs/ja/specdojo/references/command-reference-setup.md`: `.markdownlint.yaml` の説明の重複と、`doctor` の説明の読みにくさに関する指摘を照合し、当たるものを直した。

## 3. 申し送り

- Job の例を routine から実行する確認と、`exec queue` の例の実行は行っていない。どちらも agent を起動するため、実装・schema・コマンドの help との照合にとどめた。
- 判断が要るもの（個票の対応結果に選択肢とお勧めを記載）: orchestrator attach の分割、exec-config-guide の判定・停止・再開の分割、approach と kata の手順の分割、plan-result-lifecycle-guide の移行の分割と章の位置。
- 判断が要るもの: exec-operation-guide.md の「register実行の再開」は、hook が変更を戻して統合段で止まった register の run を --resume-note で executor から再開するとしているが、実装（src/exec/register-resume.ts）は register の統合段から executor へ戻す指定を拒否する。お勧めは PJR-6HDC の意図に合わせて実装を変える案。本文は変えていない。
- CHANGELOG に書く事項（Fixed・ドキュメント）の文案は個票の対応結果にある。CHANGELOG.md は変えていない。
- quick-start-guide.md の schedule の章に内部の互換入口の schedule build が3か所残る。指摘の範囲外のため変えていない。
- prj-0002 側の統括の設定（PJR-RVZQ）が済んだかは確かめていない。PJR-T9N4 の個票は open のまま。
- 検証に使った tmp/j99h は、削除に承認が要り残っている。Git の変更一覧には出ない。不要なので削除してよい。
- 統合の後に docs:build と採点をオーケストレーターが確かめる。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

個票に挙がった指摘を実装・schema・コマンドと照合して判定し、当たるものを日本語版で直して英語版にも反映した。方針の判断が要るものは、選択肢とお勧めを個票に記録した。
