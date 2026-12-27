---
specdojo:
  id: prj-0001:pjr-h0dq-guard-ignored-agent-local-settings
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
  registered_at: "2026-12-27T18:23:22Z"
  due_on: null
  completed_at: "2026-12-27T19:34:19Z"
  conclusion: git の除外の対象でも、agent が手元の設定（claude・copilot）と opencode の依存を変えたら、次の agent を起動する前に止めるようにした
  derived_from:
    - PJR-T9D1
  commit_type: fix
  commit_scope: exec
---

# PJR-H0DQ git の除外の対象でも、agent が手元の設定を変えたら見つける

## 1. 概要

除外済みの .claude/settings.local.json に agent が hook や許可を書いても、保護の検査に出ない。0.23.0 で除外が既定になるため直す。

## 2. 入力

- 由来: PJR-T9D1 の対応結果の「残る注意」。オーケストレーターが cli の `src/exec/agent-protected-config.ts` を読み、`GENERATED_PATHS` に手元の設定が入り、git の除外の対象なら保護の検査から外れることを確かめた（2026-12-28）。実行での再現はしていない
- PJR-T9D1 で、新しく導入するリポジトリではこのファイルの除外が既定になった。0.23.0 の公開の前に直す
- claude が自分でこのファイルを書く場面（承認の記憶など）があるため、今は外している。公式の文書で確かめる
- 入れる版: 0.23.0

## 3. 完了条件

- agent が `.claude/settings.local.json` に hook や許可を作る・変えると、git の除外の対象でも、次の agent を起動する前に止まるか、書いた内容が効かない状態になる。
- provider 自身が実行のたびに書く、設定として働かない変化では止まらない。何を書くかを公式の文書か実際の実行で確かめ、根拠を対応結果に書く。
- `.github/copilot/settings.local.json` と、`GENERATED_PATHS` のほかのファイルについても、設定として働くかを確かめ、同じ基準で扱う。
- 人が起動の前から置いていたファイルが変わらないだけなら止めない。
- テストで、作る・変える・起動の前からある・provider が書く場合を確かめてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。保護された設定と配布する許可の設定の変更が要るときは、差分の案を対応結果と報告の `handoff` に書く。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                                              |
| --- | -------------------------------------- | ---- | ---- | ----------------------------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | PJR-T9D1 の「残る注意」とコードで確かめた。直す前のコードでの実行はしておらず、同じ条件を足したテストに置き換えた |
| 2   | 直してテストを足す                     | DEV  | done | `cli:src/exec/agent-protected-config.ts` とテスト、exec設定ガイド（日英）                                         |
| 3   | 対応結果にまとめる                     | DEV  | done | 下の対応結果                                                                                                      |

## 5. 対応結果

agent の起動の前後の比較（`cli:src/exec/agent-protected-config.ts`）を、次のとおり直した。

- `.claude/settings.local.json` を、ignore 済みなら除外する一覧（`GENERATED_PATHS`）から外した。作る・変える・消すと、ignore 済みでも `agent-config-write:` で止まり、次の agent（reporter・再試行・次の task）を起動しない。起動の前からあって変わらないファイルは止めない。
- `.github/copilot/` を保護の対象に足した。今までは ignore に関係なく、`settings.json` と `settings.local.json` のどちらも対象外だった。
- `.opencode/package.json` は、ignore 済みでも、opencode が自分で書く分（`@opencode-ai/` の package の registry の版と、`name`・`version`・`private`・`description`・`license`）を除いた残りを前後で比べる。`scripts`・`trustedDependencies`・ほかの依存・`overrides`、JSON として読めない内容、リンクへの差し替えは止まる。人が前から置いた依存に opencode が自分の依存を足すだけなら止めない。
- exec設定ガイド（日英）の保護の対象と除外の説明を直した。
- 確認: `agent-protected-config`・`provider-scaffold`・`antigravity-session` の単体テスト 247 件が通り、変えたファイルは Prettier の検査を通った。型検査・全件のテスト・lint は親の検証で確かめる。

### 5.1. 設定として働くかの調べ

| ファイル                                                     | 設定として働くか                                                                                                                                                  | provider が自分で書く場面                                                                                                                                           | 扱い                                 | 根拠                                                                                                                                                                                                                                           |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `.claude/settings.local.json`                                | 働く。`permissions`・`hooks`・`env` を書け、未追跡なら `allow` は信頼の確認なしで効く                                                                             | 許可の確認で「今後は聞かない」を選んだときと、`/config` の出力の形式を選んだとき。どちらも対話の操作で、書く内容は設定。worktree では元の checkout のファイルに書く | 常に比べる                           | <https://code.claude.com/docs/en/settings>。この run（task worktree での `claude -p`）でも、project と cli の worktree にこのファイルは作られていない                                                                                          |
| `.github/copilot/settings.local.json`・`settings.json`       | 働く。`hooks`・`enabledPlugins`・`extraKnownMarketplaces` などを書ける。Copilot CLI は `.claude/settings.json` と `.claude/settings.local.json` の `hooks` も読む | 文書には、人が作るファイルとしか書かれていない。CLI が自動で書く場面の記載は無い                                                                                    | 常に比べる                           | <https://docs.github.com/en/copilot/reference/copilot-cli-reference/cli-config-dir-reference>                                                                                                                                                  |
| `.opencode/package.json`                                     | 働く。opencode は起動時にここから依存を導入する                                                                                                                   | 起動のたびに、自分の plugin の依存を足す                                                                                                                            | opencode が書く分を除いて比べる      | <https://github.com/anomalyco/opencode/pull/6302>（設定のディレクトリの `package.json` から起動時に導入する変更。検索の結果の要約で確かめ、<https://opencode.ai/docs/plugins/> の今の本文には記載を見つけられなかった）、PJR-K1ZD の実行の記録 |
| `.opencode/.gitignore`                                       | 働かない。除外の規則だけで、保護の比較は ignore を走査の省略に使わない                                                                                            | 起動時に作る                                                                                                                                                        | 今までどおり除外                     | PJR-K1ZD の実行の記録                                                                                                                                                                                                                          |
| `.opencode/package-lock.json`・`bun.lock`・`node_modules/**` | 単独では働かない。人が置いた plugin や tool が読み込むときだけ、導入された package が動く                                                                         | 起動のたびに書く                                                                                                                                                    | 今までどおり除外（残る注意に書いた） | 同上                                                                                                                                                                                                                                           |
| `.specdojo/doc-index.json`                                   | 働かない。runner が worktree の準備と統合の前に作り直す                                                                                                           | -                                                                                                                                                                   | 今までどおり除外                     | `cli:src/exec/agent-protected-config.ts` のコメント                                                                                                                                                                                            |
| `.claude/worktrees/**`                                       | 働かない。Claude Code が別の worktree を置く作業用の場所                                                                                                          | 対話で worktree を作るとき                                                                                                                                          | 今までどおり除外                     | 同上                                                                                                                                                                                                                                           |

- _ASSUMPTION_: opencode が書く `.opencode/package.json` は `dependencies` の `@opencode-ai/plugin` と版だけ、という形は、公式の文書に明記が無く、opencode の実装の記憶と公開されている lock ファイルの例に頼った。この環境からは opencode を起動できず、実物で確かめていない。形が違えば opencode の run がすべて `agent-config-write:` で止まるため、取り込みの前に opencode の agent を 1 回流して止まらないことを確かめる。

### 5.2. 保護された設定と配布する許可の設定の変更の案

今回は変えていない。runner の前後の比較だけで止まる状態で、agent の側でも書き込みを拒むなら、次を足す。

- `cli:templates/claude/settings.edit.json` と、導入済みのリポジトリの `.specdojo/claude/settings.edit.json` の `permissions.deny` の、`"Edit(.github/actions/**)"` などディレクトリの行の並びに `"Edit(.github/copilot/**)"` を足す。足したら、`cli:tests/src/shared/provider-scaffold.test.ts` の `runnerOnlyDirectories` から `.github/copilot/` を消す。
- `cli:templates/antigravity/settings.edit.json` の `permissions.deny` に `"write_file(.github/copilot/)"` を足す（実行時に組み立てる設定には、もう入る）。

### 5.3. CHANGELOG に書く事項

- 区分: 修正
- 文案: agent が手元の設定（`.claude/settings.local.json`、`.github/copilot/settings.local.json`）に hook や許可を書くと、`.gitignore` の対象でも `agent-config-write:` で止めるようにしました。`.github/copilot/` の設定と、opencode が起動時に導入に使う `.opencode/package.json` の `scripts`・ほかの依存なども同じに止めます。人が前から置いたファイルが変わらなければ止まりません。in-place の実行の間に、同じ作業ツリーの対話の Claude Code で「今後は聞かない」を選ぶと、このファイルが変わるため止まります（PJR-H0DQ）。

### 5.4. 残る注意

- Copilot CLI は `.github/hooks/` の hook も読む（上の Copilot の文書）。このディレクトリは保護の対象に無く、今回の範囲（手元の設定）の外のため足していない。別の項目で足すかを決める。
- Claude Code 2.1.211 以降は、worktree の中で起動すると元の checkout の `.claude/settings.local.json` を読み書きする。task worktree の外にあるこのファイルは、前後の比較の対象に無い。agent の書き込みは provider の許可と sandbox で防ぐ前提になる。
- `.opencode/` の lock ファイルと `node_modules/**` は比べない。人が置いた plugin や tool が読み込む package を agent が差し替えても検知しない。
- in-place の実行の間に、人が同じ作業ツリーで手元の設定を変えると止まる。原因を確かめて `--resume` で再開する。

## 6. 関連ドキュメント

- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[prj-0001:pjr-t9d1-default-gitignore-env-local|PJR-T9D1]]
