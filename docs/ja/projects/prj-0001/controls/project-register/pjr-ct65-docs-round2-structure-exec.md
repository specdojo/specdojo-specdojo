---
specdojo:
  id: prj-0001:pjr-ct65-docs-round2-structure-exec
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
  registered_at: "2026-12-17T14:53:59Z"
  completed_at: "2026-12-17T16:17:45Z"
  conclusion: 6 文書の 2 回目の手直しを cli の develop へ取り込んだ（1530afc）。分割など判断が要る指摘は対応結果に残した。
  derived_from:
    - PJR-C5HG
  commit_type: docs
  commit_scope: guides
---

# PJR-CT65 ガイドの 2 回目の手直し（編集・構成・exec 設定・worktree・kata・オーケストレーター）

## 1. 概要

再採点で残った指摘と、README から外して正本に無かった説明を直す

## 2. 入力

- 利用者の承認（indie、2026-12-16・2026-12-17）: 採点の指摘の手直しと、手元の develop への取り込み。0.19.0 に含める
- 1 回目の手直しは track doc-grade-1216 で済んだ。タスクの開き直しは人の操作が要るため、2 回目は todo で流す

## 3. 完了条件

対象: `docs-editing-guide`・`docs-structure-guide`・`exec-config-guide`・`exec-worktree-guide`・`kata-guide`・`orchestrator-operation-guide`（いずれも `cli:docs/ja/specdojo/guides/`）。

- 指摘の正本は `docs/ja/projects/prj-0001/execution/grade/results/cli/` の対象文書の記録（`specdojo.<文書名>.yaml`）と、同じ記録が指す `criteria/` の完了条件の詳細である。blocker と major をすべて直し、minor は同じ箇所か、誤りが明らかなものを直す。
- 直す前に、実装・schema・ほかの正本に照らす。誤った指摘は直さず、理由を対応結果に書く。決まりの意味を変えないと解けない指摘、文書の分割や追加が要る指摘は直さず、「判断が要る指摘」として選択肢を対応結果に書く。
- 分量を増やして解かない。同じ説明は 1 か所にまとめ、ほかは章タイトルで参照する。外した説明は、参照先に同じ情報があることを確かめる。
- ID・ファイル名・status・見出しの名前と、対象以外の文書は変えない。`CHANGELOG.md`・`package.json`・保護された設定は変えない。対応結果の「CHANGELOG に書く事項」に文案を書く。
- 文書の検査は親の検証で確かめる。採点はオーケストレーターが流すため、流せないことを理由に未完了としない。
- `docs-editing-guide`: `@specdojo/docs-lint` は必須ではなく、SpecDojo 文書向けの検査を使う場合だけ足すことが読み取れる。
- `kata-guide`: 型は導入した npm package から参照し、lockfile によって SpecDojo と同じ版に固定されることが読み取れる。
- `orchestrator-operation-guide`: 利用リポジトリでのオーケストレーターの設定の置き場が、claude・opencode・codex・antigravity のそれぞれについて `config scaffold` の実装と合っている。
- `exec-worktree-guide`: 「標準手順」の統合先が、単独運用は対象 project の `develop`、複数人・複数 actor の運用は `develop` から切った feature だと読み取れる（正本は `git-branching-standard` と `branch-workflow-guide`）。
- `docs-structure-guide` の複数リポジトリの統合・復旧の章の分割は行わない。判断が要る指摘として残す。

## 4. 作業内容

| No  | 作業                                             | 担当               | 状態 | メモ                                               |
| --- | ------------------------------------------------ | ------------------ | ---- | -------------------------------------------------- |
| 1   | 6 文書の採点の指摘を、実装・schema・正本と照らす | DEV                | done | 誤りは `exec-config-guide` の F007 の一部だけ      |
| 2   | `docs-editing-guide` を直す                      | DEV                | done | major 2 件（D2 CLI の前提）を含む                  |
| 3   | `docs-structure-guide` を直す                    | DEV                | done | major 1 件（章の分割）は判断が要る指摘として残した |
| 4   | `exec-config-guide` を直す                       | DEV                | done | major 2 件（commit の許可リスト・変更手順）を含む  |
| 5   | `exec-worktree-guide` を直す                     | DEV                | done | 標準手順の統合先を書き分けた                       |
| 6   | `kata-guide` を直す                              | DEV                | done | 型の参照元と版の固定を足した                       |
| 7   | `orchestrator-operation-guide` を直す            | DEV                | done | provider ごとの置き場の表を足した                  |
| 8   | 対象 6 文書を再採点する                          | オーケストレーター | open | 採点はオーケストレーターが流す                     |

## 5. 対応結果

### 5.1. 実施内容と成果物

成果物は `cli:docs/ja/specdojo/guides/` の 6 文書で、ID・ファイル名・status・見出しの名前は変えていない。

- `docs-editing-guide`: 文書サイトのビルドに D2 CLI v0.9.0 が要ることと導入の手順を、本文と CI の例に足した。`@specdojo/docs-lint` は任意で、SpecDojo の文書向けの検査を使うリポジトリだけが足すと明記した。`architecture` 図の辺にラベルを付けられないという誤りを直し、設定リファレンスと README の再掲を参照に替えた。
- `docs-structure-guide`: 別リポジトリのプロダクト文書は `deliverable trash` で移せないこと、`branch-only` のときの記録の順、package の中身の正本（`package.json` の `files`）を書いた。Job の checkpoint の仕組みと旧 Timeline の説明を参照に替えた。
- `exec-config-guide`: commit 対象の許可リストは schedule 由来の edit と review に使い、登録簿由来の edit には使わないことを書いた。reporter を `--dry-run` で確かめる条件、antigravity の名簿、`allow_commands`、`npm run lint:md` の適用条件を補った。`max_concurrency` の説明を 1 か所に集め、`run.*` の 2 節を「run 全体の設定」の下へ移し、説明のない登録簿 ID を外した。
- `exec-worktree-guide`: 統合先を、単独運用は `develop`、複数人・複数 actor の運用は `develop` から切った feature と書き分けた。同期を使う project でのイベントの commit、`prepare` の失敗からの直し方、`remove --force` が検査を飛ばすこと、対象 run 以外の記録の変更で止まることを補った。
- `kata-guide`: 型は導入した npm package から参照し、lockfile によって CLI と同じ版に固定されることを書いた。配置の規則は命名標準への参照に替え、`prj-overview-recipe` の説明の誤りを直した。
- `orchestrator-operation-guide`: claude・codex・opencode・antigravity・copilot の設定の置き場を、`config scaffold` の実装と雛形に合わせて表にした。`orch:terra` からの移行と `orchestrator attach` を足し、プロダクトリポジトリの push は指示本文が未対応で利用者が行うことを書いた。

### 5.2. 直さなかった指摘と理由

- `exec-config-guide` F007 の一部: schedule の `--dry-run` は reporter を表示しない、という指摘は、`--worktree` と `--auto` の経路だけに当てはまる。本文の例（`--worktree` なしの `--task`）は `src/exec/run/in-place.ts` を通り、reporter とその起動コマンドも表示する。例は変えず、`--worktree` と `--auto` を付けない条件だけを足した。
- `exec-config-guide` F015 の一部: 「オーケストレーター」へ統一した。見出し「エージェントの定義」は、見出しの名前を変えない条件のため残した。

### 5.3. 判断が要る指摘

次は、文書の分割・追加か、対象外の文書の変更が要るため直していない。どれも選択肢 A は現状のまま置く案である。

| 文書と指摘                           | 内容                                                             | 選択肢 B                                                                                                                                                           |
| ------------------------------------ | ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `docs-structure-guide` F007（major） | 複数リポジトリの統合・復旧・追跡の章が、配置のガイドに入っている | 「複数リポジトリ運用」のガイドへ分け、`branch-workflow-guide`・`exec-worktree-guide`・`exec-operation-guide`・`specdojo-config-reference` の章参照とカタログを直す |
| `docs-structure-guide` F008          | 「doc-index.json の約束ごと」は拡張と CLI の開発者向けである     | schema か拡張の README へ移す                                                                                                                                      |
| `docs-structure-guide` F009          | `lib/` の配置など、本体の開発者向けの方針が入っている            | 本体の開発者向け文書へ移す                                                                                                                                         |
| `docs-structure-guide` F011          | `Refs:` の規範が標準ではなくガイドにある                         | `git-branching-standard` へ移し、ガイドは参照にする                                                                                                                |
| `docs-editing-guide` F004            | 文書サイトの構築・公開が、編集のガイドに入っている               | 「文書サイトの構築・公開」のガイドへ分ける                                                                                                                         |
| `exec-config-guide` F005             | Git の環境隔離とテストの規約は、本体の開発者向けである           | 本体の開発者向け文書へ移す                                                                                                                                         |
| `exec-config-guide` F006             | 検証結果の機械判定の仕様は、設定の選び方と更新の時機が異なる     | evidence と検証判定のリファレンスへ分ける                                                                                                                          |
| `exec-worktree-guide` F005           | 登録簿の項目の競合解決は、分割コマンドの説明ではない             | `exec-operation-guide` へ移し、参照にする                                                                                                                          |
| `kata-guide` F002                    | Slidev の検証手順は、型の使い分けとは読者が異なる                | Slidev のガイドへ分け、`command-reference` の参照 2 か所と `src/shared/slidev-scaffold.ts` の案内文を直す                                                          |
| `orchestrator-operation-guide` F006  | 指示本文の同期手順は、本体の保守者向けである                     | `sysd-orchestrator-agent-settings` の「保守」へ移す                                                                                                                |

### 5.4. CHANGELOG に書く事項

文案（「変更」の節）:

- ガイドの説明を実装に合わせて直しました。文書サイトのビルドには D2 CLI v0.9.0 が要ること、登録簿の項目の実行では commit 対象を `targets` の許可リストで絞らないこと、worktree の統合先（単独運用は `develop`、複数人の運用は feature）、オーケストレーターの設定の provider ごとの置き場を書いています（PJR-CT65）。

### 5.5. 残課題

- 対象 6 文書の再採点（オーケストレーターが流す）。`docs-structure-guide` は章の分割をしていないため、major が 1 件残る見込みである。
- オーケストレーターの指示本文（`cli:.agents/specdojo-orchestrator.agent.md`）は、プロダクトリポジトリの push を利用者へ引き渡すとしている。`guarded-push --repo` に対応させるかは、人が決める。
- `cli:docs/ja/product/040-system-design/sysd-orchestrator-agent-settings.md` の「npm スクリプト」の一覧は、現在の scaffold が足すスクリプトと合わない。この項目の対象外のため直していない。

## 6. 関連ドキュメント

- [[prj-0001:pjr-c5hg-doc-grade-1216]]: 起票の元になった採点の項目
- [[specdojo:docs-editing-guide]]・[[specdojo:docs-structure-guide]]・[[specdojo:exec-config-guide]]・[[specdojo:exec-worktree-guide]]・[[specdojo:kata-guide]]・[[specdojo:orchestrator-operation-guide]]: 直した文書
- [[specdojo:git-branching-standard]]・[[specdojo:branch-workflow-guide]]: 統合先の正本
- [[specdojo:id-and-file-naming-standard]]・[[specdojo:command-reference]]・[[specdojo:specdojo-config-reference]]: 再掲をやめて参照に替えた先
