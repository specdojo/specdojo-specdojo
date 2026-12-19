---
specdojo:
  id: prj-0001:pjr-2qdy-orchestrator-body-onboarding
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: in-progress
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-18T13:01:01Z"
  due_on: "2026-12-24"
  derived_from:
    - PJR-5XXE
  depends_on:
    - PJR-EW25
    - PJR-MENW
---

# PJR-2QDY オーケストレーターの本文とオンボーディングの skill を、起動時の段階の判別に合わせる

## 1. 概要

起動したら状態を判別するコマンドを流し、段階に合わせて話を始めるよう、オーケストレーターの本文（配布の雛形）と specdojo-onboarding の skill を直す。本文は保護された設定のため、案を個票に書き、indie の承認のあと feature ブランチで反映する。

## 2. 入力

- 版の計画（indie、2026-12-18）: 0.19.0 に含める。期限は 12/24。

## 3. 完了条件

- PJR-EVNR の決定に従い、オーケストレーターの本文（cli の `.agents/specdojo-orchestrator.agent.md` を正本とし、各環境の薄い入口は `npm run orchestrator:sync` で作る）と配布の skill `specdojo-onboarding`（cli の `.agents/skills/specdojo-onboarding/SKILL.md`）の案を作る。どちらも保護された設定のため、executor は全文の案を個票の対応結果と報告の `handoff` に書き、オーケストレーターが indie の承認のもとで feature ブランチに置く。
- 本文の「セッションの始めと終わり」を、起動したら最初に `npx specdojo orchestrator brief --project <project-id> --format json` を読む形に書き直す。段階 0〜2 では skill `specdojo-onboarding` に従ってその段階を進め、段階 3 では注意を順に扱う（handoff・受信箱・移行のお知らせ・古い配布の写し・review と waiting）。今の始めの手順（`doctor` の `[!!] notice` と `[!!] inbox` を見る）は、`brief` の注意に置き換えて重複させない。
- 手元の設定に `user.nickname` が無いとき（`missing-nickname` の注意）は、誰が使っているかを聞き、名簿にあれば `config set-user` で覚え、無ければ skill `specdojo-joining` に従う、と本文に書く（PJR-847G の 5.3 の 1 行を取り込む）。
- skill `specdojo-onboarding` を段階ごとの手順に作り直す: 段階 0（project の ID と名前を聞いて作る。PJR-MENW で足したコマンドを使う）、段階 1（統合ブランチを作る）、段階 2（最初の項目を起票する）、段階 3 になったら注意の扱いを本文へ返す。`init` が 2 問だけを聞く前提（PJR-MENW）にそろえる。今の skill の中で 0.19.0 で外した設定（`register_sync`）や古い前提が残っていないかを見直す。
- 本文の変更が、本文と薄い入口の同期の検査（`validate-orchestrator-sync`）と、本文を読むテスト（agent の筋書きのテストなど）を通ることを、案を置いた後にオーケストレーターが確かめる。英語版の本文があれば、日本語版と同じ範囲で直す案を書く。
- `CHANGELOG.md` は変えず、対応結果の「CHANGELOG に書く事項」に文案を書く。

## 4. 作業内容

| No  | 作業   | 担当   | 状態 | メモ |
| --- | ------ | ------ | ---- | ---- |
| 1   | _TODO_ | _TODO_ | open | -    |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
