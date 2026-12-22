---
specdojo:
  id: prj-0001:pjr-6q8z-product-docs-grade-r6
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-22T02:03:02Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-22T02:35:21Z"
  conclusion: 保管場所の trash、ロックを消す条件、routine の busy スキップ、オーケストレーターの承認の範囲、構成の更新責務を実装に合わせ、2 つの CDSD の検証の章を正本への参照に縮めた。
  derived_from:
    - PJR-VC91
---

# PJR-6Q8Z 製品の文書の採点の指摘を直す（2 回目、実装との食い違い）

## 1. 概要

採点し直し（deliv-r6-1222）で残った重い指摘のうち、実装や設定と食い違うもの（保管場所・routine の再判定・OpenCode の設定例・承認の範囲・役割）を直し、大きくなりすぎた検証の章を縮める

## 2. 入力

- 採点 run-id deliv-r6-1222・deliv-r6c-1222（2026-12-22、opus の採点者）
- 前回の採点者の求めで足した検証の章が、今回は大きさの指標で重い指摘になった。検証の手順は共通の正本への参照にする

## 3. 完了条件

- 採点 run-id `deliv-r6-1222`・`deliv-r6c-1222`（2026-12-22）の重い指摘のうち、実装や設定と食い違うものを直す。対象と指摘は次のとおり。どれも、直す前に実装・設定・関係する文書を読んで当たっているかを確かめ、根拠の場所を対応結果に書く。
  - `sld-specdojo`（F001・F008・F010・F012）: 実在しない `archive/` を旧文書の置き場として載せている。実在する `trash/` の行が無い。`.locks/` を消す条件が、`exec-lifecycle` のロックを取るほかのコマンドを挙げていない。
  - `stsd-routine-run`（F002・F011）: busy で飛ばした回を次の定時で再判定するという規則が、lease が有効な定義の実装と合わない。
  - `tsd-ollama-opencode`（F004・F009・F011〜F013）: モデル名・`small_model`・agent の名前が、今の `opencode.json` と `.opencode/agents/` と合わない。設定例と接続確認のコマンドを今の設定に合わせる。
  - `sysd-orchestrator-agent-settings`（F001）: 状態を変える操作を毎回承認するとしているが、オーケストレーターの指示本文は、任された範囲と記帳を承認なしに行ってよいとしている。指示本文に合わせる。
  - `cdsd-planning`（F004）: 構成の更新の責務を持つ役割が、`cdfd-overview` と食い違う。
  - `cdsd-planning`・`cdsd-sharing`（大きさの指標）: 前回の直しで足した「運用・検証」の章が本文の 4 割を超えた。検証の手順は共通の正本（ガイド・schema）への参照に置き換え、この文書に固有の照合の条件だけを残して縮める。
- 業務の価値・ライセンス・承認者・CI の参照を求める指摘は、前回の判断（PJR-VC91・PJR-Y7DE の対応結果）のとおり直さない。
- 決まっていないこと（`opr-docs-site-publishing` の `gh workflow run` の担い手、`opr-agent-cli-update` の障害の優先度）は、人の判断を待つため変えない。
- 範囲の外の文書と、保護された設定は変えない。`status` は変えない。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- 整形・lint を流す。全件のテストは報告の validations に載せない（`not_run` も、決まった理由のない `not_applicable` も、runner が失敗と扱う）。

## 4. 作業内容

| No  | 作業                                         | 担当               | 状態 | メモ                                                                              |
| --- | -------------------------------------------- | ------------------ | ---- | --------------------------------------------------------------------------------- |
| 1   | 対象の指摘を実装・設定・関係する文書と照らす | DEV                | done | 結果は対応結果の表                                                                |
| 2   | 当たっている指摘を直し、検証の章を縮める     | DEV                | done | 5 文書を変更した。`tsd-ollama-opencode` は今の設定と一致しており、変更していない  |
| 3   | 変更した文書の整形・lint とカタログの検証    | DEV                | done | 全件の検査は親の検証が流す                                                        |
| 4   | 直した文書を採点し直す                       | オーケストレーター | open | 採点は executor の範囲の外。統合の後にオーケストレーターが `grade run` で起動する |

## 5. 対応結果

### 5.1. 指摘ごとの結果

パスは、断りがなければ `cli:` の下のもの。

| 文書                               | 指摘                   | 結果                                                                                                                                                                                        | 根拠                                                                                                                                                                                                                                                                                                                     |
| ---------------------------------- | ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `sld-specdojo`                     | F001・F008・F010       | 当たっている。`archive/` の行を実在する 3 つの `trash/` の行に置き換え、廃止時の移し先と `supersedes` を書く側も直した                                                                      | `src/deliverable/trash.ts`、[[specdojo:docs-structure-guide]] の「公開しない旧文書の保管」、[[specdojo:id-and-file-naming-standard]]。`archive/` は両リポジトリに無く、`links.json` を読む実装も無い                                                                                                                     |
| `sld-specdojo`                     | F012                   | 当たっている。`.locks/` を使うコマンドを挙げ、どれも稼働せず `owner.json` の `pid` のプロセスも無いことを、消す条件にした                                                                   | `src/register/lifecycle-lock.ts` を使う `src/register/register.ts`・`src/grade/run.ts`・`src/git/git.ts`・`src/git/guarded-push.ts`・`src/exec/run/lock.ts`、`src/exec/events.ts` の `scheduler.lock`、`src/exec/stop-request.ts`、`src/orchestrator/inbox-triage.ts`、`src/shared/cross-process-lock.ts`                |
| `stsd-routine-run`                 | F002・F011             | 当たっている。lease を取った回は busy スキップでも完了の印が付くため、次の due の起動の扱いを、lease の有無と実行機会の異同で分けた。流し直しの決定と実装の食い違いは、未決の `M-04` にした | `src/routine/routine.ts` の `publishRoutineOccurrence`（結果を問わず呼ぶ）・`settleLeaseSkip`、`src/routine/sync.ts` の `acquireRoutineLease`・`routineLeaseSlot`、[[prj-0001:pjr-kvwh-routine-busy-skip-not-retried]]                                                                                                   |
| `tsd-ollama-opencode`              | F004・F009・F011〜F013 | 今の本文には残っていない。設定例と接続確認のモデル `gemma4:e4b-mlx` は設定にあり、`small_model` と `edit-agent` は本文に無い。モデル名を替えるときの更新先も書いてある。変更なし            | 採点の記録は 2026-10-28 のもので、`deliv-r6-1222` は失敗し結果を書いていない（`project:docs/ja/projects/prj-0001/execution/grade/pipeline/tsd-ollama-opencode-52505ddbc526.json`）。`project:opencode.json`、`project:.opencode/agents/`、`project:.specdojo/agent-members.yaml`、`project:.specdojo/exec-defaults.yaml` |
| `sysd-orchestrator-agent-settings` | F001                   | 当たっている。コマンドでなく、何をするか・中身・影響を示して承認を聞く形に直した。任された範囲と記帳を承認なしに行うことを、設計方針・責務分担・実行フローでそろえた                        | `.agents/specdojo-orchestrator.agent.md` の「基本方針」「承認の聞き方」、[[specdojo:orchestrator-operation-guide]] の「対話の進め方」                                                                                                                                                                                    |
| `cdsd-planning`                    | F004                   | 当たっている。プロジェクト構成と運用構成の更新責務を PM から ARC に直し、PO が決めるものを書き分けた                                                                                        | [[cdfd-overview]] の `P-01`・`P-12`、[[cdfd-project-config]] の `P-01-01`・`P-12-04`                                                                                                                                                                                                                                     |
| `cdsd-planning`・`cdsd-sharing`    | 大きさの指標           | 当たっている。データストアごとの検証の表を、正本への参照の一覧と、文書に固有の照合の 1 段落に置き換えた。移設の経緯の文も消した                                                             | [[specdojo:cdsd-rulebook]] の「本文要件」、`src/grade/size-metrics.ts`                                                                                                                                                                                                                                                   |

検証の章（「関連仕様と検証」と「確認事項と変更影響」）が本文に占める割合は、手元の概算で `cdsd-planning` が 40% から約 23%、`cdsd-sharing` が 46% から約 27% になった。重い指摘の上限（30%）は下回るが、軽い指摘の上限（20%）は超える。どちらの章も型が求めるため、これ以上は削っていない。

直した行の近くの軽い指摘のうち、次も直した。

- `sld-specdojo`: 見張りのコマンド名、既定の除外に無い報告、検証の対象範囲、削除可の説明の重複
- `stsd-routine-run`: スキップの意味、lease の取得の条件、重複する文
- `cdsd-sharing`: 監視結果の未決の範囲

### 5.2. 残課題

- 人の判断が要る: lease を取る定義で、busy スキップの回を流し直すか（`stsd-routine-run` の `M-04`）。PJR-KVWH は流し直すと決めたが、後から入った lease の完了の印により、今の実装は流し直さない。追う登録項目がないため、起票が要る。
- 範囲の外の文書: [[specdojo:routine-operation-guide]]・[[cdfd-routine]] の `E-05-05`・[[bdd-routine-definition]] は、lease の有無を分けずに流し直すと書いている。`M-04` の決定に合わせて直す。
- `tsd-ollama-opencode` は採点が 2 回続けて結果を残せていない。10 月の記録の指摘が残り続けるため、採点が止まる原因を確かめてから採点し直す。
- `stsd-routine-run` の大きさの指標（sample の 2.5 倍が上限）は、今回の追記で少し増え、重い指摘のまま残る。遷移を図と表の両方に書くことを型が求めるため、この項目では縮めていない。
- 両 CDSD の `_TODO_`（業務データ辞書が未作成）は、辞書を作るまで残る。
- 作業用の `tmp/edit6q8z.py` は、削除が許可されず worktree に残った。commit の対象外である。

### 5.3. CHANGELOG に書く事項

製品の動作の変更はない。文書の変更として次を書く。

- 製品の文書 5 件を実装に合わせて直した。旧文書の保管場所（`trash/`）、実行ロックを消す条件、lease を使う定期処理の busy スキップの扱い、オーケストレーターの承認の範囲、プロジェクト構成の更新責務を含む。

## 6. 関連ドキュメント

- [[sld-specdojo]]・[[stsd-routine-run]]・[[sysd-orchestrator-agent-settings]]・[[cdsd-planning]]・[[cdsd-sharing]]: 直した文書
- [[tsd-ollama-opencode]]: 確かめて変更しなかった文書
- [[prj-0001:pjr-vc91-product-docs-grade-r5-data]]・[[prj-0001:pjr-y7de-product-docs-grade-r5-tsd]]: 前回の直しと、直さない指摘の判断
- [[prj-0001:pjr-kvwh-routine-busy-skip-not-retried]]・[[prj-0001:pjr-xzzm-routine-sync-branch-lease]]: busy の流し直しと lease の決定
