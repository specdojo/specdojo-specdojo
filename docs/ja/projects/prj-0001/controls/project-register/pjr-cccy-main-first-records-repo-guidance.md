---
specdojo:
  id: prj-0001:pjr-cccy-main-first-records-repo-guidance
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
  registered_at: "2026-12-26T13:16:16Z"
  due_on: "2027-01-05"
  completed_at: "2026-12-27T00:54:21Z"
  conclusion: main で始めて統合ブランチを対話で作る案内に、README・ガイド・標準・orchestrator brief・オンボーディングの skill をそろえた
  derived_from:
    - PJR-F7A7
  commit_type: feat
  commit_scope: init
---

# PJR-CCCY 記録用リポジトリを main で始め、統合ブランチを対話で作る案内に改める

## 1. 概要

README・Quick Start・案内・ブランチの標準を、main に土台を置き project ごとの develop を対話で作る形に合わせる

## 2. 入力

- indie の決定（2026-12-26、PJR-F7A7）: 案 B
- 公開前の PJR-6JDC の、develop で始めると設定に書く動きは残し、案内だけを変える
- main への最初の commit は利用者が行う。オーケストレーターは main に commit しない

## 3. 完了条件

- README・Quick Start・オンボーディングの案内（配布する skill の正本と写しを含む）が、`main` で始めて土台だけを利用者が commit し、`project/<project-id>/develop` をオーケストレーターとの対話で作る流れになっている。
- `main` で始めたとき、`init` の「次の手順」と `orchestrator brief` の案内が、最初の commit → 統合ブランチの作成 → 起票の順でつながる。commit が無い状態で失敗するコマンドを案内しない。
- `develop` で始めた場合に設定へ `integration_branch` を書く動きは残す。すでにある project の設定と、既定のブランチ名は変えない。
- Git ブランチ運用標準の「別リポジトリ構成のブランチ」が決定と合い、2 つ目の project を足すときの始め方（どこから分けるか）と、`develop` 1 本で運用しているリポジトリの扱いが書いてある。
- 使い捨てのリポジトリで、`main` での導入から起票の commit までを通すテストがある。1 つの記録用リポジトリに 2 つ目の project を足す場合も、1 つ目の途中の記録を含まずに始められることを確かめる。
- オーケストレーターが `main` に commit する案内になっていない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                       | 担当 | 状態 | メモ                                                                                                       |
| --- | ------------------------------------------ | ---- | ---- | ---------------------------------------------------------------------------------------------------------- |
| 1   | 今の動きと、案内・標準の書かれ方を確かめる | DEV  | done | 配る skill の正本（`cli` の `.agents/skills/`）は保護された設定で、executor は直せないと分かった           |
| 2   | 案内・標準・テストを決定に合わせる（日英） | DEV  | done | README・Quick Start・標準・リファレンス・`init`・`brief`・テストを直した。skill は変更案を対応結果に書いた |
| 3   | 検証し、対応結果にまとめる                 | DEV  | done | 変えた範囲のテスト・型検査・ESLint・Prettier を流した。markdownlint と全件のテストは親の検証で確かめる     |

## 5. 対応結果

### 5.1. 直したこと

変えたのは `cli` のリポジトリである。

- **README（日英）**: `git init -b main` で始め、`npx specdojo init` の土台を利用者が `main` に commit する。project と統合ブランチ `project/prj-0001/develop` は、オーケストレーターとの対話で作る。手で行う場合は、`git switch -c project/prj-0001/develop main` の後に `init --exec --provider claude --project prj-0001` を流して commit する。
- **Quick Start（日英）**: 導入のコマンドと統合ブランチの説明を同じ流れに直し、対話の例に、統合ブランチを作る承認のやり取りを足した。一括の `init` を `main` で流した場合の案内と、`develop` で始めたリポジトリの扱いも書いた。
- **Git ブランチ運用標準（日英）の「別リポジトリ構成のブランチ」**: プロジェクトリポジトリは `main` で始め、project ごとの `project/<project-id>/develop` を `main` から分けると定めた。`main` への最初の commit は利用者が行うこと、2 つ目以降の project も `main` から分けること、`develop` 1 本で運用しているリポジトリはそのまま使えて移行は必須でないことを書いた。
- **ブランチワークフローガイド（日英）**: 「両方のリポジトリを develop 1 本で運用する」を、`develop` で始めたリポジトリの運用として書き直した。
- **`orchestrator brief`**: 段階 1 の案内を `git branch <統合ブランチ>` から `git switch -c <統合ブランチ>` に変えた。ローカルに `main` があれば `main` を起点に足す。commit が無いときの文は、利用者が最初の commit を行うこと、オーケストレーターは `main` に commit しないことを言う形にした。
- **`init` の「次の手順」**: 統合ブランチがまだ無く、今のブランチが統合ブランチでないとき、commit の後に `git switch -c <統合ブランチ>` の手順を足した。`develop` で始めた場合は今までと同じである。
- **コマンドリファレンス（導入と設定、オーケストレーター、日英）**: 上の 2 つに合わせた。

`develop` の上で project を作ると設定に `"integration_branch": "develop"` を書く動き、すでにある project の設定、既定のブランチ名は変えていない。

### 5.2. 配る skill の変更案（保護された設定）

オンボーディングの skill の正本は `cli` の `.agents/skills/specdojo-onboarding/SKILL.md` で、保護された設定のため直していない。写し（`templates/agent-skills/`）は正本から作り直されるため、こちらも直していない。完了条件の「配布する skill の正本と写し」は、次の案を反映するまで満たしていない。

「段階 1: 統合ブランチを準備する」の 2 段落目を、次の文に置き換える案である。

> 起点は `main` を勧める（`brief` が案内する `git switch -c <integration-branch> main`。`main` が無ければ今の commit）。作るブランチと起点を示して承認を得て、`npx specdojo git --project <project-id> -- switch -c <integration-branch> <start-point>` で作って切り替える。ほかの project の統合ブランチを起点にしない。段階 0 で作った project の設定は未 commit のまま統合ブランチへ移るので、切り替えた後に対象・ブランチ・メッセージを示して承認を得てから、統合ブランチへ commit する。履歴の書き換えや強制切り替えはしない。commit がまだ無く、今のブランチが `main` のときは、土台の commit のコマンド（`git add . && git commit -m "chore: initialize SpecDojo"`）を示して利用者に行ってもらい、済むまで待つ。`main` には commit しない。`main` 以外のブランチで commit が無いときは、初回 commit の対象・ブランチ・メッセージを示して承認を得てから本文の Git 方針で準備する。リモート追跡にあるブランチは `brief` が既存として扱うため、重ねて作らない。

_ASSUMPTION_: `specdojo git --project <project-id> -- switch -c ...` が通ることは確かめていない。今の skill は同じ入口で `branch` と `switch` を使っている。反映する人が確かめる。

反映した後は、`cli` で `npm run orchestrator:sync` を流して写しを作り直す。

### 5.3. 迷った点

- `brief` の案内を「作って切り替える」に変えた。作るだけでは今のブランチが `main` のままで、次に案内する起票が `main` に入るためである。起点に `main` を足したのは、1 つ目の project の統合ブランチの上で 2 つ目の統合ブランチを作ると、途中の記録が入るためである。`main` が無いリポジトリでは今までどおり今の commit から分ける。
- README の手で行う手順は、先に統合ブランチを作ってから project を作る順にした。project の設定が `main` に入らず、`main` が土台だけになる。
- 一括の `init --yes` を `main` で流して commit すると、project の雛形は `main` に入る。動きは変えず、Quick Start に、土台だけを `main` に置くには先に統合ブランチを作ると書いた。
- 親の検証に含まれるテストと型検査のうち、変えた範囲だけを executor でも流した。完了条件が求めているためと、足したテストが通ることを確かめずに渡せないためである。

### 5.4. 検証

- `init-first-run.integration.test.ts` に、使い捨てのリポジトリで `main` での対話の `init` → 土台の commit → `config init --project` → `brief` の案内する統合ブランチの作成 → project の commit → `register add --commit` までを日英で流すテストを足した。続けて 2 つ目の project を `main` から足し、`main` が土台の commit のままであること、2 つ目の統合ブランチに 1 つ目の設定・個票・文書が無いこと、2 本の分かれ目が土台の commit であることを確かめる。
- 既にある `main` で始めるテストに、「次の手順」が commit → 統合ブランチ → 起票の順に並ぶことの確認を足した。
- 統合テスト 2 ファイル（35 件）、`brief` と `init` の単体テスト 7 ファイル（129 件）、型検査、変えた TypeScript の ESLint（error 0 件、前からある行数の警告 1 件）、変えたファイルの Prettier が通った。
- 英訳 5 件の翻訳元のハッシュを更新した。ブランチ運用標準とブランチワークフローガイドは、編集を一時的に戻したハッシュが更新前の記録と同じこと（英訳が最新だったこと）を確かめてから更新した。Quick Start とリファレンス 2 件は、PJR-6JDC が同じ日に更新した値を前提にした。
- 確かめていないこと: 変えた Markdown の markdownlint と英訳の構造の検査は、executor の権限で流せなかった。親の検証（`npm run lint:md:changed`・`npm run test:docs`）で確かめる。`exec run` は通していない。

### 5.5. CHANGELOG に書く事項

- 変更: README・Quick Start・Git ブランチ運用標準の案内を、プロジェクトリポジトリを `main` で始め、project ごとの統合ブランチ `project/<project-id>/develop` をオーケストレーターとの対話で作る形に変えました。`develop` で始めたリポジトリは、そのまま使えます（PJR-CCCY）。
- 変更: `orchestrator brief` の段階 1 の案内を、`git branch <統合ブランチ>` から、作って切り替える `git switch -c <統合ブランチ>`（ローカルに `main` があれば `main` から）に変えました（PJR-CCCY）。
- 追加: `init` の「次の手順」に、統合ブランチがまだ無いとき、commit の後に作って切り替える手順を足しました（PJR-CCCY）。

PJR-6JDC の事項のうち、案内を `develop` にそろえたと読める文は、この項目の内容に合わせて書く。

### 5.6. 残ること

- 配る skill の変更案（「配る skill の変更案（保護された設定）」）の反映と、写しの作り直し。
- project ごとの統合ブランチの設定には、その project だけが入る。同じリポジトリの project の間で起票し合うときの設定の持ち方は、この項目では確かめていない。
- 作業用のファイル `tmp/cccy-prev-hash.mjs` が、プロジェクトリポジトリの作業ツリーに残っている。削除が権限で止まった。`tmp/` は commit の対象外である。

## 6. 関連ドキュメント

- 決定: [[prj-0001:pjr-f7a7-records-repo-main-and-project-develop]]
- 前の項目: [[prj-0001:pjr-6jdc-onboarding-first-run-fixes]]
- 直した標準: [[specdojo:git-branching-standard]]
- 直したガイド: [[specdojo:quick-start-guide]]、[[specdojo:branch-workflow-guide]]
