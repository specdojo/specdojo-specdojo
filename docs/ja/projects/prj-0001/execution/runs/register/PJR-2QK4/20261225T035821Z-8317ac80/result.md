---
specdojo:
  id: prj-0001:xer-pjr-2qk4-20261225t035821z-8317ac80
  type: exec-result
  task_id: PJR-2QK4
  mode: edit
  status: blocked
  project_id: prj-0001
  origin: register
  plan_ref: runs/register/PJR-2QK4/20261225T035821Z-8317ac80/plan.md
  started_at: "2026-12-25T03:59:21.744Z"
  completed_at: "2026-12-25T04:10:23.931Z"
  agent: opus-executor
  block_reason: "executor validation failed or not run: git の終了コードの実測（index.lock の取り合い・dubious ownership）"
---

# Edit Result

## 1. 実施内容

- PJR-2QK4 の指摘 41 件を本文・実装・正本と照らした。executor の判定は、当たる指摘が 37 件、一部だけ当たる指摘が 3 件、外れる指摘が 1 件だった。
- `cli` の対象 11 文書と、成果物カタログ `dct-external-interface-specs.yaml` の overview 1 行を直した。個票には判定の表、判断が要る 6 件、検証、残課題を記録した。
- 文書の status、実装、テスト、保護された設定、CHANGELOG は変更していない。
- runner の検証では、適用対象の整形・スキーマ・図の検査がすべて passed だった。git の終了コード 128 は `cli` の `src/shared/git.ts` の判定と照らしただけで、実測していない。

## 2. 変更ファイル

- `docs/ja/projects/prj-0001/010-deliverables-catalog/dct-external-interface-specs.yaml`: 成果物カタログの overview を 1 行直した。対応する指摘は、リモート通信を含まないとする記述と `ifx-cmd-git-cli` の内容が相反するというもの（F007）。
- `cli:docs/ja/product/010-business-specs/010-data-flow/cdfd-deprecation.md`: 廃止の CDFD を、指摘（廃止の承認者、E-13-05 の停止条件と保管先）の照合に基づいて修正した。PO の承認を記載した。
- `cli:docs/ja/product/010-business-specs/020-data-model/ccd-project-planning.md`: 計画の概念データモデルを、指摘（計画トラックとマイルストーンの関連、調査根拠の照合）の照合に基づいて修正した。
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-execution.md`: 実行の概念データストアを、指摘（job run の検証手順、routine 実行状態の照合）の照合に基づいて修正した。job run の記録をスキーマで検査する手順を記載し、見本の JSON で確認した。
- `cli:docs/ja/product/010-business-specs/020-data-model/cdsd-sharing.md`: 共有の概念データストアを、指摘（管理単位ごとの検証対象・確認手順・合格条件の不足）の照合に基づいて修正した。
- `cli:docs/ja/product/010-business-specs/020-data-model/stsd-deliverable.md`: 成果物の状態遷移の定義を、指摘（許可する遷移、遷移条件の判定、未決事項の扱い、初期値の根拠など）の照合に基づいて修正した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-register-response.md`: 登録項目対応の業務プロセス仕様を、指摘（評価結果の必須条件と実行サイクルの CDFD の食い違い、存在しない U-01 への参照）の照合に基づいて修正した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-register-resume-audit.md`: 中断実行の再開と監査の業務プロセス仕様を、指摘（再開の判断条件と状態変化の欠落、U-01 の参照の食い違い）の照合に基づいて修正した。
- `cli:docs/ja/product/010-business-specs/030-business-model/bps-task-selection-preparation.md`: タスク選定と準備の業務プロセス仕様を、指摘（job 系の非起動の判定、作業場所を用意できない場合の責務と停止範囲、Job 計画と job run の出力）の照合に基づいて修正した。
- `cli:docs/ja/product/010-business-specs/060-glossary/gl-execution.yaml`: 実行の用語集を、指摘（routine の流し直しの説明、pipeline の段の列挙など）の照合に基づいて修正した。「実行の停止」と「実行 lock」の用語追加は、人の判断事項として申し送る。
- `cli:docs/ja/product/020-external-interface-specs/ifx-cmd-git-cli.yaml`: Git CLI の外部インターフェース仕様を、指摘（未決事項の追跡先、`git -C` と cwd の指定、終了コード、stdin の契約、`side_effects` の範囲など）の照合に基づいて修正した。
- `cli:docs/ja/product/020-external-interface-specs/ifx-index.yaml`: 外部インターフェース一覧を、指摘（未決事項の追跡先、GitHub 連携の「確認・更新」の記述、ファイル連携の扱い）の照合に基づいて修正した。

## 3. 申し送り

- 判断 1: gl-execution（ready）に「実行の停止」「実行 lock」の用語を足すか。お勧めは、人が定義を承認して足す。
- 判断 2: Git・GitHub の連携の未決を進める登録簿の項目を 1 件起票する（お勧め）。起票後に ifx-cmd-git-cli・ifx-cmd-github-cli・ifx-index の記述を ID に直す。
- 判断 3: ifx-cmd-git-cli を経路ごとに分けるか。お勧めは今の 1 文書のまま。
- 判断 4: ifx-index の対象をファイル連携へ広げ、ifx-file-agent-evidence の行を足すか。お勧めは足す。
- 判断 5: 成果物の状態で許す遷移（降格、廃止からの復帰、draft を後継なしで終える扱い）。お勧めは、降格だけを足し、復帰は新しい文書で行い、draft は人の判断で廃止する。
- 判断 6: draft から ready への証跡。お勧めは、確定した commit と、対応する個票または finalize の result。
- 対象外のため直していない文書: bps-deprecation-storage の保管庫の範囲が古い。bps-deprecation-process の判断の担当の未決は、cdfd-deprecation に PO の承認を書いたため見直せる。
- PJR-XCFD で job run の検査の設定を変えたら、cdsd-execution の説明を合わせる。
- 一時ファイル 3 件が project の tmp/2qk4/ に残っている（git の管理外）。削除が権限で止まったため、消してほしい。
- 統合の後に docs:build と採点を流す。
- 適用外の検証（runner の判定）: `npm run validate:history-links`（変更に 履歴蓄積ファイル（登録簿の個票 `controls/project-register/pjr-*.md` など、pjr-index.md と runner が書く plan・result を除く） がない）

## 4. 進め方

前回の指摘を見せない採点で出た指摘を、本文・実装・正本と一件ずつ照らし、当たるものを直した。方針の判断が要る事項は、申し送りに残した。
