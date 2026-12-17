---
specdojo:
  id: prj-0001:xer-t-doc-grade-1216-mdmh-20261217t000856z-95c57d8b
  type: exec-result
  task_id: T-DOC-GRADE-1216-MDMH
  mode: edit
  status: complete
  project_id: prj-0001
  plan_ref: runs/schedule/T-DOC-GRADE-1216-MDMH/20261217T000856Z-95c57d8b/plan.md
  started_at: "2026-12-17T00:09:09.490Z"
  completed_at: "2026-12-17T00:14:53.631Z"
  agent: carbon-executor
  execution: agent
  approach: fully-guided
  targets:
    - cli:docs/ja/specdojo/standards/git-branching-standard.md
---

# Edit Result

## 1. 実施内容

- Git ブランチ運用標準の採点の指摘 23 件のうち、21 件を反映しました。
- F004 は、標準の記述が `PJR-2TX0` の決定どおりで正しいと判断し、決まりを変えていません。古いガイドの側に修正が必要です。
- F005 は、解くには `develop` 1 本を必須とするか推奨とするかの決まりの変更が必要なため、判断待ちとしました。
- F010 は commit メッセージ規約を別の標準へ分けず、適用範囲に含めることを明記して解きました。
- 親 runner の検証では、適用された `lint:md:changed`、`lint:fm:changed`、`lint:mermaid`、`lint:d2`、`test:docs`、`validate:schema` が成功しました。標準に載せた `main` への push 拒否の確認例は、sandbox で実行できず、人による確認が必要です。

## 2. 変更ファイル

- `cli:docs/ja/specdojo/standards/git-branching-standard.md`: 採点の指摘 21 件を反映しました。CLI の専用ブランチ経路の手順と挙動の説明は削り、登録簿運用ガイドへの参照にしました。層2の Pull Request の要件と squash / rebase merge の不使用は、正本の章にまとめました。内部の登録簿 ID への言及を外し、番号のない見出しを「4.3.1. 昇格方式の適用開始」に変えました。適用範囲には commit メッセージ規約を含め、`main` の取り込みの契機を具体化しました。統合の Pull Request は register 項目の正式承認としての承認ゲートに当たらないことも明記しました。

## 3. 申し送り

- 標準に載せた `main` への push 拒否の確認例は未実行です。executor は配布される入口のコードを読んで、拒否メッセージと終了コード 1 を確かめたのみのため、人が本文の例を 1 回実行して確認してください。
- F004（major、標準の決まりは変えず）: PJR-2TX0 の決定は PJR-11EX の統合専用 actor を置き換え、exec の成果も Pull Request で統合する。標準の『bypass を許可する actor は置かない』が正しい。cli:docs/ja/specdojo/guides/branch-workflow-guide.md の「CODEOWNERS と branch protection を設定する」にある、統合専用 GitHub App / service account を bypass actor にする記述が古いため、ガイド側の修正が必要。
- 判断が要る指摘 F005（minor）: 標準の「別リポジトリ構成のブランチ」はどちらのリポジトリも統合ブランチを `develop` 1 本にすると書き、branch-workflow-guide の「プロダクトリポジトリの統合先を指定する」はプロダクト側にブランチ戦略を求めず GitHub flow のトピックブランチも指定できると書く。選択肢: (a) `develop` 1 本を必須とし、ガイドの GitHub flow の記述を改める。(b) プロダクトリポジトリでは推奨とし、標準に例外を書く。
- 判断が要る点（F016 の関連）: 複数人運用の exec の Pull Request に、merge の条件として承認（review approve）を求めるかが決まっていない。標準には、統合の Pull Request は register 項目の正式承認としての承認ゲートに当たらないことだけを明記した。branch-workflow-guide の `develop` の保護設定は承認 1 件以上を必須としており、bypass を置かない場合は exec の Pull Request にも承認が要る。選択肢: (a) 必須 CI だけで merge する。(b) 承認 1 件以上を求める。
- F011 の関連: branch-workflow-guide の「通常の作業ツリーで開始する」は、複数人運用でもローカルの `develop` を push する手順のままで、人の直接 push の禁止と両立しない。標準に合わせ、リモートを取り込んで一致を確かめる手順へ直す必要がある。
- F015 の関連: 標準は `main` の取り込みの契機を、昇格の前と、昇格後も `develop` を使い続けるときの次の作業の前とした（branch-workflow-guide の「project developをmainへ統合する」の手順に基づく）。同ガイドの「mainの更新を取り込む」は『定期的に』のままなので、そろえるとよい。
- F010: commit メッセージ規約を別の標準へ分ける案は、文書の新設と標準の一覧の変更を伴うため行わず、適用範囲に含めることを明記した。分離するかは別途判断する。
- 見出しの変更: 番号のない見出し「適用範囲（本方式が有効になる時点）」を「4.3.1. 昇格方式の適用開始」に変えた。cli の docs・src・tests に、この見出し名を参照する箇所は見つからなかった（docs の trash は除く）。
- 進め方と型の適用: rulebook・recipe・sample は無く、standard-authoring-standard と既存の章構成に従った。指摘の照合のため、宣言された資料のほかに specdojo-config-reference、register-operation-guide、docs-structure-guide、orchestrator-operation-guide、branch-workflow-guide、command-reference、`src/shared/register-branch.ts`、`templates/lefthook/tools/specdojo-pre-push.mjs`、登録簿の PJR-2TX0・PJR-11EX・PJR-PGYD を読み取り専用で参照した。
- 削除・統合の根拠: CLI の専用ブランチ経路の段落は、手順と挙動が登録簿運用ガイドの「専用ブランチへの同期（v0.10.0）」にあるため削り、参照にした。層2の Pull Request の要件は「運用規模ごとの必須条件」、squash / rebase merge の不使用は「developからmainへの昇格方式」を正とし、ほかは参照または禁止事項の行だけにした。`PJR-2TX0`・`PJR-11EX`・`PJR-EVWA` への言及は、配布先の読者が参照できないため外した。
- 作業用の一時ファイル tmp/mdmh-edit.py がプロジェクト worktree に残っている（実行も削除も承認待ちで止まり、行っていない）。`tmp/` は commit の対象外で、不要なので消してよい。
- 適用外の検証: `npm run validate:schema:file`（変更したのは Markdown 1 ファイルだけで、`*.yaml` / `*.yml` の変更がない）
- 適用外の検証: `npm run validate:history-links`（個票・plan・result などの履歴蓄積ファイルを変更していない）
- 適用外の検証: `specdojo catalog validate`（変更は cli リポジトリの標準 1 ファイルだけで、docs/ja/projects/ 配下に及ばない）
- 人の確認が必要: `node tools/specdojo-pre-push.mjs --protect-main`（標準に載せた main への push の拒否の確認例は、sandbox で実行の承認が要り試せなかった。配布される入口のコードでは、`refs/heads/main` を含む入力で拒否メッセージを出し終了コード 1 を返すことを読んで確かめた。人が本文の例を 1 回実行して確認する）
- rate limit後に carbon-executor から opus-executor へ切り替え、2026-12-17T00:10:21.770Z に再開

## 4. 進め方と型の適用

rulebook、recipe、sample は無いため、`standard-authoring-standard` と既存の章構成に従って磨き込みました。 指摘の照合では、宣言された資料のほかに、次を読み取り専用で参照しています。これは plan が定める参照範囲の外を含みます。`specdojo-config-reference`、`register-operation-guide`、`docs-structure-guide`、`orchestrator-operation-guide`、`branch-workflow-guide`、`command-reference`、`src/shared/register-branch.ts`、`templates/lefthook/tools/specdojo-pre-push.mjs`、登録簿の `PJR-2TX0`・`PJR-11EX`・`PJR-PGYD`。 削除と統合の根拠は次のとおりです。 - CLI の専用ブランチ経路の手順と挙動は、登録簿運用ガイドの「専用ブランチへの同期（v0.10.0）」にあるため、削って参照にしました。 - 層2の Pull Request の要件は「運用規模ごとの必須条件」を正とし、squash / rebase merge の不使用は「developからmainへの昇格方式」を正としました。ほかは参照または禁止事項の行だけにしています。 - `PJR-2TX0`・`PJR-11EX`・`PJR-EVWA` への言及は、配布先の読者が参照できないため外しました。 F004 は `PJR-2TX0` の決定に照らして標準の決まりを保持しました。F005 は決まりの意味の変更になるため、直していません。
