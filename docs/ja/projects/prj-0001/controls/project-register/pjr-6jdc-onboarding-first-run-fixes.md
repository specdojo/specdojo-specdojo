---
specdojo:
  id: prj-0001:pjr-6jdc-onboarding-first-run-fixes
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: waiting
  priority: high
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-25T22:00:03Z"
  due_on: "2026-12-28"
  block_reason: "integrate failed: cli: pre-integration check failed (no repository was integrated in this attempt): cli: merge conflicts with feature/day-1226-code: docs/en/specdojo/references/command-reference-orche…"
  derived_from:
    - PJR-PZVF
  commit_type: fix
  commit_scope: init
---

# PJR-6JDC 初めての導入で、案内どおりに進めない所を直す

## 1. 概要

init の一括の設定でニックネームが保存されない、案内するブランチの名前が違う、次の手順の順が逆、という 3 つと軽い文の誤りを直す

## 2. 入力

- 2026-12-26 の監査で見つかり、indie が同じ日に起票と対応を承認した
- PZVF の No 1（npm の 0.21.0 で再現済み）: `init --yes --nickname <名前>` の後も `orchestrator brief` が `missing-nickname` を出す
- No 2（再現済み）: README と Quick Start は `git init -b develop` で始めるが、brief は `project/prj-0001/develop` を作るよう案内する。`init` は `integration_branch` を書かない
- No 3（再現済み）: init の「次の手順」は commit より起動を先に案内する。commit の無いまま brief の案内に従うと、ブランチの作成が失敗する
- 軽い指摘は PZVF の対応結果の表の No 6〜17 にある

## 3. 完了条件

- No 1: 一括の設定でも、渡したニックネームを手元の設定に保存し、直後の brief が注意を出さない。既にある手元の設定のほかの値は消さない。
- No 2: README・Quick Start・init・brief の案内するブランチが 1 つにそろう。どちらにそろえるかは、既存の利用者の設定を変えない方を選び、理由を書く。複数の project を同じリポジトリに置く場合も説明できる形にする。
- No 3: 「次の手順」は commit を先に案内する。commit が無いときの brief は、先に commit することを案内する。
- 軽い指摘のうち、文を直すだけで済むものを日英で直し、直したもの・見送ったものを表にする。No 5（英語の設定での置き場）は動きを変えず、置き場と理由を英語の README と Quick Start に 1 文足す。
- 一時のリポジトリで `init --yes` から `register add` まで日英で流し、案内どおりに進めることを確かめる統合テストがある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く（無ければ「なし」）。
- 保護された設定の変更が要るときは、案を対応結果に書き、報告の `handoff` にも書く。
- 日本語の文書を直して英訳があれば、英語版も同じ内容に直し、翻訳元のハッシュを更新する。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。迷った点は選んだ理由を対応結果に書く。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------------------------------------- |
| 1   | 今の動きと影響の範囲を確かめ、直し方を決める | DEV  | done | 統合ブランチは `develop` にそろえると決めた。理由は対応結果に書いた |
| 2   | 直して、テストと文書（日英）をそろえる       | DEV  | done | No 1〜5 と、軽い指摘のうち 9 件を直した                             |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 変えた範囲のテスト・型検査・整形を流した。全件は親の検証で確かめる  |

## 5. 対応結果

### 5.1. 直したこと

- **No 1**: `--nickname` で渡した名前を、一括の `init` と `config init --project` でも手元の設定の `user.nickname` に保存する。ほかの値は残す。
- **No 2**: 案内を `develop` にそろえた。`develop` の上で新しい project を作ると、`init` と `config init` が `"integration_branch": "develop"` を設定に書き、`brief` はそれを読む。README と Quick Start（日英）にも書いた。
- **No 3**: 「次の手順」は、対話・一括の `init` とも commit を先頭にした。commit が無いときの `brief` は、ブランチの作成ではなく最初の commit を案内する。
- **No 5**: 英語の README と Quick Start に、置き場が `docs/ja/` で決まっていることと、中身は選んだ言語で書くことを足した。

変えたのは `cli` のリポジトリである。コードは `src/init/init.ts`・`src/init/messages/`・`src/orchestrator/brief.ts`・`src/shared/git.ts`、文書は README・Quick Start・環境の準備ガイド・コマンドリファレンス（導入と設定、オーケストレーター）の日英である。

### 5.2. 統合ブランチを `develop` にそろえた理由

- 既定の `project/<project-id>/develop` と、すでにある project の設定は変えない。書くのは新しく project を作るときだけなので、既存の利用者の動きは変わらない。
- [[specdojo:git-branching-standard|Git ブランチ運用標準]] は、別リポジトリ構成のプロジェクトリポジトリを `develop` 1 本と定めている。README と Quick Start の構成はこれに当たる。
- 複数の project を同じリポジトリに置くときは、足す project にも `"integration_branch": "develop"` を書いて共有する。分けるときは省き、既定の project ごとのブランチを使う。
- `main` など、ほかのブランチで始めたときは書かない。`guarded-push` が送る統合ブランチは `develop` と `project/<project-id>/develop` だけのためである。このときは `brief` が既定のブランチの作成を案内する。

### 5.3. 迷った点

- `--nickname` を渡さず既定の `owner` を使ったときは保存しない。本人が選んだ名前ではなく、`brief` が使う人を聞くのが正しいためである。Quick Start の一括の例には `--nickname` を足した。
- 渡した名前が既存の名簿に無いときは、保存せずに警告を出し、残りの雛形を作る。保存すると以後のコマンドが設定の読み込みで止まるためである。
- Git の状態は再試行しない `gitProbe` で読む。`gitResult` は「リポジトリでない」場合も再試行して待ち、`git init` の前の `init` が遅くなったためである。

### 5.4. 軽い指摘の扱い

番号は PZVF の表のものである。

| No  | 扱い   | 内容・理由                                                                                         |
| --- | ------ | -------------------------------------------------------------------------------------------------- |
| 4   | 直した | 英語の案内を `When you start creating deliverables, …` にした                                      |
| 6   | 直した | 英語の README に、英語版の無い型は日本語版を使うと足した                                           |
| 7   | 見送り | 警告を出す条件の変更で、文の直しでは済まない                                                       |
| 8   | 直した | 英語の Quick Start の引用を実際の文に合わせた。日本語は合っていた                                  |
| 9   | 直した | 日本語の Quick Start のリンクの表示名 2 か所を題に合わせた                                         |
| 10  | 直した | 「`orch:opus` などの起動スクリプト」にした                                                         |
| 11  | 直した | コマンドのコメントを、exec の設定は起動後の会話で足すと直した                                      |
| 12  | 直した | 図から `events/` を外し、最初の起票で加わると書いた                                                |
| 13  | 直した | Quick Start に、`claude-executor` は `sonnet-executor` を指す別名と書いた                          |
| 14  | 直した | 環境の準備ガイドに `[--]` の意味を足し、Quick Start の「段階 0」を言い換えた                       |
| 15  | 見送り | 画面の言語の方針を先に決める必要がある                                                             |
| 16  | 見送り | 複数のコマンドの表示の変更で、文の直しでは済まない                                                 |
| 17  | 直した | 「既定値を使います」に `project=prj-0001` のように値を出す。表示だけの小さい変更なので一緒に直した |

### 5.5. 検証

- `init-first-run.integration.test.ts` に、一時のリポジトリで `init --yes` から commit、`brief`、`register add` までを日英で流すテストを足した。`main` で始めた場合、手元の設定のほかの値、名簿に無い名前、`--dry-run` も確かめる。
- `init`・`brief`・設定のコマンドの 13 ファイル、182 件のテストが通った。
- 型検査、変えたファイルの ESLint（error 0 件）と Prettier が通った。
- 英訳 4 件の翻訳元のハッシュを更新し、日本語版の今の値と同じことを確かめた。英訳の構造の検査は executor の権限で流せず、親の検証の `npm run test:docs` で確かめる。

### 5.6. CHANGELOG に書く事項

- 変更: `develop` の上で `init` か `config init --project` が新しい project を作ると、設定に `"integration_branch": "develop"` を書くようにしました。すでにある project の設定と既定値は変わりません（PJR-6JDC）。
- 変更: `init` の「次の手順」は commit を先に案内し、既定値の表示に使った値を出すようにしました（PJR-6JDC）。
- 修正: 一括の `init` と `config init --project` に渡した `--nickname` が手元の設定に保存されず、`orchestrator brief` が `missing-nickname` を出していたのを直しました（PJR-6JDC）。
- 修正: commit が 1 つも無いリポジトリで、`orchestrator brief` が失敗するブランチの作成を案内していたのを、最初の commit の案内に直しました（PJR-6JDC）。

### 5.7. 残ること

- 見送った No 7・15・16 を別の項目にするかは、indie が決める。
- 保護された設定の変更は要らない。

## 6. 関連ドキュメント

- 元の項目: [[prj-0001:pjr-pzvf-trial-0210-first-user]]
