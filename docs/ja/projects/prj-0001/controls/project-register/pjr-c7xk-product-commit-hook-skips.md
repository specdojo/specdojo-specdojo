---
specdojo:
  id: prj-0001:pjr-c7xk-product-commit-hook-skips
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: high
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-21T13:36:23Z"
  due_on: "2026-12-26"
  completed_at: "2026-12-21T15:02:55Z"
  conclusion: 統合の commit で、親の検証で通った検査の hook をプロダクト側でも飛ばすようにした。検証した内容と commit する内容が同じときに限る。
  derived_from:
    - PJR-BQXF
---

# PJR-C7XK プロダクトへの統合の commit で、親の検証で通った全件テストがもう一度流れる

## 1. 課題内容

run の統合で、project 側の commit は通った検査の hook を飛ばすが、プロダクト側の commit には渡していない。cli を変える run ごとに全件テストが重なり、その間ロックを持ってほかの run と記帳を待たせる

## 2. 入力

- 観測（2026-12-21）: PJR-BQXF の統合で、親の検証の `cli:test-unit`・`cli:test-integration` が passed なのに、cli への commit の lefthook が `npm test` を 8 分ほど流した。その間、PJR-C4KY の開始・6 件の起票・guarded-push の確認が待った。`cli:src/exec/repo-integration.ts` の `commitProductWorktree` は hook を飛ばす環境変数を渡していない。project 側は `integrationCommitSkipHooks` で渡している
- indie の依頼（2026-12-21）: Claude に余裕があるので、並列度を上げて進める

## 3. 影響範囲

| 観点         | 影響                                                                               |
| ------------ | ---------------------------------------------------------------------------------- |
| スコープ     | `cli` の統合の commit（register・schedule の worktree の run）と evidence の記録   |
| スケジュール | `cli` を変える run ごとに、統合が全件テストの分（観測では 8 分ほど）延びていた     |
| コスト       | 同じ検査を 2 回流す計算の資源と、ロックを待つほかの run・記帳の時間                |
| 品質         | 検証した内容と commit する内容が同じときだけ外すため、確かめていない内容は通さない |
| 関係者       | run を並べて流すオーケストレーターと利用者                                         |

## 4. 対応方針

| 項目     | 内容                                                             |
| -------- | ---------------------------------------------------------------- |
| 原因     | 入力のとおり                                                     |
| 対応策   | 完了条件の範囲で executor が案を比べて決め、理由を対応結果に書く |
| 依存事項 | なし                                                             |
| 完了条件 | 下の一覧                                                         |

完了条件:

- run の統合で、プロダクトリポジトリへの commit（`cli:src/exec/repo-integration.ts` の `commitProductWorktree`）でも、`pipeline.commit_hook_skips` に従って、親の検証で通った検査と同じ hook を飛ばす。飛ばしたことを、project 側と同じ形でログに出す。
- 飛ばすのは、対応する親の検証がすべて runner の記録で `passed` のときだけとする。`not_applicable`・失敗・記録なしでは飛ばさない。親の検証の後に、そのリポジトリの commit する内容が変わったときも飛ばさない（いまの仕組みで分かる範囲を確かめ、対応結果に書く）。
- どのリポジトリの検証が、どのリポジトリの hook を覆うかを取り違えない。`cli:test-unit` の結果で vscode の hook を飛ばさない。設定の書き方を増やす必要があれば、案を比べて理由を書く。いまの設定のままで cli への commit に効くこと。
- register の run と schedule の run の両方、止まった後の再開でも同じに動く。
- ロックを持つ時間が短くなるほかに、統合の順番・失敗したときの記録は変えない。
- テストで、飛ばす場合・飛ばさない場合・別のリポジトリの検証しか無い場合を確かめる。設定リファレンスの説明を直す。`CHANGELOG.md` は変えず、対応結果に「CHANGELOG に書く事項」を書く。
- `.specdojo/exec-defaults.yaml` と `lefthook.yml` は保護された設定のため変えない。要るときは案を対応結果と報告の `handoff` に書く。
- typecheck・lint・関係する単体テストを流す。全件のテストは親の検証で確かめるので、流せないことだけを理由に incomplete にしない。

## 5. 対応結果

### 5.1. 変えたこと

- プロダクトへの commit でも `pipeline.commit_hook_skips` に従い、`LEFTHOOK_EXCLUDE` で hook を外す。register の run（`register-finalize.ts`）と schedule の run（`schedule-integrate.ts`）が、同じ関数 `productCommitHooks` を使う。
- 外したときは `cli: commit hooks skipped (covered by passed parent validations): typecheck, test` とログに出す。検証は通ったが内容が変わったため外さなかったときは `cli: commit hooks kept (...)` と出す。
- 統合の順番、ロックの取り方、失敗したときの記録は変えていない。

### 5.2. どのリポジトリの hook を覆うかの決め方

`covered_by` のラベルのリポジトリと、commit 先のリポジトリが一致する要素だけを効かせる。設定の書き方は増やしていない。

| 案                                   | 判断     | 理由                                                                                             |
| ------------------------------------ | -------- | ------------------------------------------------------------------------------------------------ |
| ラベルのリポジトリから決める         | 採る     | いまの `cli:typecheck` などの設定のまま `cli` に効き、書き間違いで別のリポジトリに効くことがない |
| 要素に `repo` を足す                 | 採らない | ラベルと二重になり、食い違いの検査が要る。保護された設定の変更も要る                             |
| すべてのリポジトリに同じ hook を使う | 採らない | `cli:test-unit` の結果で vscode の hook を外してしまう                                           |

- 複数のリポジトリのラベルを混ぜた要素は、どこにも効かせない（hook を流す側に倒す）。
- 同じ名前の hook は、リポジトリが違えば並べて書けるようにした。同じリポジトリでの重複は、これまでどおりエラーにする。
- project への commit も同じ決め方になる。これまでは `cli:` の検証で project 側の同じ名前の hook も外していた。いまの project の `lefthook.yml` に `typecheck`・`test` は無いため、動きは変わらず、ログの行だけが出なくなる。

### 5.3. 検証の後に内容が変わったときの扱い

それまでの evidence には、変わったファイルの名前と検証の結果しか無く、検証の後の内容の変化は分からなかった。そこで、親の検証を始める前のプロダクトの worktree の指紋（`HEAD` の tree と、未 commit のファイルの種類・内容）を、検証の記録の `content_fingerprint` に残すようにした。commit の直前に計算し直し、同じときだけ hook を外す。

- schedule の統合の再試行は、検証をやり直さずに統合先を取り込む。取り込みで内容が変わった場合は hook を流す。
- register の再開は、統合先を取り込むと親の検証をやり直す。指紋も新しくなるため、通れば hook を外す。
- 指紋の無い古い evidence からの再開、指紋を計算できない場合は hook を流す。
- 分からない範囲: git が無視するファイル（`node_modules` など）の変化は見ない。project 側は、検証の後に runner が result・個票を書くため指紋で比べず、これまでの判断のままとした。
- hook の整形で commit の後に差分が残ると、runner は `--amend` で入れ直す。内容が変わっているため、この commit では hook を外さない（project 側と同じ）。

### 5.4. 確認結果

- 追加した統合テスト `product-commit-hooks.integration.test.ts`（7 件）が通った。schedule の commit の段で、外す場合、検証の失敗・記録なし、別のリポジトリの検証しか無い場合（vscode と project）、再試行で統合先に変化が無い場合とある場合を確かめた。
- register の run は、2 リポジトリの E2E に hook の記録の確認を足して通った。register の再開で検証をやり直した後の commit は、同じ関数を通ることをコードで確かめ、専用のテストは足していない。
- `not_applicable` の扱いは、既存の単体テストで確かめている。関係する単体テスト 7 ファイル、既存の `task-repos.integration.test.ts`、typecheck、lint（エラー 0 件）も通った。全件は親の検証に任せる。
- 実際の `cli` への統合で短くなる時間は測っていない。この変更を含む版で流した run から効く。

### 5.5. CHANGELOG に書く事項

- 変更: `pipeline.commit_hook_skips` が、プロダクトリポジトリへの統合の commit にも効く。`<repo>:<id>` のラベルはそのプロダクトの commit に、`<id>` は project の commit にだけ効く。複数のリポジトリのラベルを混ぜた要素は、どの hook も外さなくなった。
- 追加: 親の検証の evidence に `content_fingerprint` を記録し、検証の後に内容が変わったプロダクトの commit では hook を外さない。
- 追加: `pipeline.commit_hook_skips` に、同じ名前の hook をリポジトリごとに書ける。

保護された設定（`.specdojo/exec-defaults.yaml`・`lefthook.yml`）の変更は要らない。

## 6. 関連ドキュメント

- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[sysd-agent-settings|エージェント実行・共通設計]]
- [[prj-0001:pjr-t01p-exec-stage-speedup|PJR-T01P]]
- [[prj-0001:pjr-bqxf-grade-copies-previous-findings|PJR-BQXF]]
