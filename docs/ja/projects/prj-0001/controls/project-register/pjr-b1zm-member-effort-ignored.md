---
specdojo:
  id: prj-0001:pjr-b1zm-member-effort-ignored
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: issue
  item_status: done
  priority: medium
  difficulty: medium
  owner: DEV
  registered_at: "2026-12-31T11:46:24Z"
  completed_at: "2026-12-31T13:10:42Z"
  conclusion: 名簿の effort を起動のコマンドに使うようにした（hotfix/0.23.4）
---

# PJR-B1ZM agent の名簿に書いた effort が、起動のコマンドに使われない

## 1. 課題内容

スキーマは effort を受け付け「provider が対応していれば渡す」と説明するが、起動のコマンドは command_params の値だけを使い、名簿の値を無視する

## 2. 入力

- 0.23.4 に入れる。土台は v0.23.3 の hotfix/0.23.4
- schema は cli の docs/specdojo/schemas/v1/agent-members.schema.yaml、組み立ては src/exec/agent-config.ts。PJR-05QZ の残課題でも挙がっている

## 3. 影響範囲

| 観点         | 影響                                                                                                                 |
| ------------ | -------------------------------------------------------------------------------------------------------------------- |
| スコープ     | `cli` の起動コマンド変数解決（`src/exec/agent-config.ts`）、単体テスト、schema 説明、`exec-config-guide`（日英）のみ |
| スケジュール | 0.23.4 のパッチ修正に含める                                                                                          |
| コスト       | 既存の `model` 展開と同じ解決経路への追加のみで小さい                                                                |
| 品質         | 名簿の `effort` を書いていない既存構成の起動コマンドは変わらず、書いた構成だけが schema の説明どおりに展開される     |
| 関係者       | `.specdojo/agent-members.yaml` で member ごとに `effort` を指定する運用者                                            |

## 4. 対応方針

次を満たしたら完了とする。

- 名簿の member に `effort` があると、起動のコマンドの `{effort}` に、その値が入る。
- `command_params` との優先の順を決め、理由とともに対応結果に書く。名簿に `effort` を書いていない利用者の起動のコマンドは、1 文字も変わらない。
- `{effort}` を持たないコマンドの provider では、今までどおり起動できる。
- 新しい機能は足さない。変えるのは、この不具合に要る範囲だけにする。
- 直した動きの単体テストがある。全件のテストと lint は親の検証で確かめる。executor が流していないコマンドは、報告の `validations` に載せない。リポジトリ全体を調べる history-links の検査は流さない。
- 利用者に見える説明が変わるときは、日本語版と英語版の両方を直す。保護された設定と `CHANGELOG.md` は変えず、文案を個票の対応結果に書く。

## 5. 対応結果

### 5.1. 解決内容と確認結果

- `cli:src/exec/agent-config.ts` の `CommandMemberAttributes` に `effort` を加え、`buildCommandVariables` で実体 member に `effort` がある場合は `{effort}` へ展開するようにした。
- `command_params` との優先の順は、**実体 member の `effort` > `command_params.by_nickname` > `command_params.by_proficiency` > `command_params.by_mode`** とした（`effort` は `BUILTIN_VARIABLE_NAMES` に入れず、`command_params` での定義を引き続き受け付ける）。理由は以下のとおり。
  - 実体 member の `model` と同じ規則（member の属性を正本とし、未指定のときだけ `command_params` へフォールバックする）にそろえ、名簿の実体属性の解決順序を一貫させるため。
  - `providers.codex` の既定のように `command_params.by_proficiency` に `effort` がある構成でも、member に `effort` を書けば必ずその値が `{effort}` に入り、名簿自体が member 単位の定義であるため `by_nickname` より優先して正本を名簿に一本化できるため。
  - 名簿に `effort` を書いていない member では、従来どおり `command_params`（`by_nickname` > `by_proficiency` > `by_mode`）の値がそのまま使われ、起動のコマンドが 1 文字も変わらないため。
- `{effort}` を持たない `command_template` の provider および member の `command` 上書きでは、テンプレート置換で `{effort}` が参照されないため今までどおり起動できる。
- `cli:tests/src/exec/agent-config-command.test.ts` に、member の `effort` が `command_params` の全層より優先されること、member に `effort` がない場合は `command_params` の解決結果が変わらないこと、`{effort}` を持たないテンプレートの provider で member に `effort` があっても起動コマンドが変わらないことの単体テストを追加した。全件のテストと lint は親の検証で確認する。
- 利用者向けの説明として、`cli:docs/ja/specdojo/guides/exec-config-guide.md`・`cli:docs/en/specdojo/guides/exec-config-guide.md`（`translated_from.source_hash` を含む）および `cli:docs/specdojo/schemas/v1/exec-defaults.schema.yaml` の `command_template` の説明を動きに合わせて更新した。

### 5.2. 保護された設定の文案

保護された設定は変更していない。`.specdojo/exec-defaults.yaml` と `.specdojo/agent-members.yaml` は今の値のままで起動コマンドが変わらないため、動作上の変更は不要である。`.specdojo/agent-members.yaml` のコメント・`note` を動きに合わせる場合の文案は次のとおり。

- 先頭コメント（23 行目付近）: `member 属性（nickname / model / mode / proficiency）で展開して解決するため` → `member 属性（nickname / model / effort / mode / proficiency）で展開して解決するため`
- `effort` を持つ Codex member（`luna-executor`・`sol-executor`・`luna-reporter`）の `note`: `reasoning effort` の指定先を `member の effort（省略時は exec-defaults の command_params）` に改める（`effort` を持たない `astra-executor` の `note` は変更不要）。

### 5.3. CHANGELOG に書く事項

`CHANGELOG.md` は変更していない。0.23.4 の節への文案は次のとおり。

- 区分: 不具合修正
  - `.specdojo/agent-members.yaml` の member に書いた `effort` が無視され、`exec-defaults.yaml` の `command_params` の値だけが使われていた問題を直しました。`model` と同じく member の `effort` を `command_params`（`by_nickname`・`by_proficiency`・`by_mode`）より優先して `command_template` の `{effort}` へ展開します。member に `effort` を書いていない構成と、`{effort}` を使わない provider の起動コマンドは変わりません（PJR-B1ZM）。
- 区分: 移行の注意（名簿に `effort` を書いている利用者向けに入れる場合）
  - `.specdojo/agent-members.yaml` の member に `effort` を書いていた場合、これまでは無視されていましたが、0.23.4 からは `exec-defaults.yaml` の `command_params` より優先して `{effort}` に使われます。`command_params` の値で動かしたい場合は、名簿の `effort` を外すか値を合わせてください（PJR-B1ZM）。

## 6. 関連ドキュメント

- [[specdojo:exec-config-guide|exec設定ガイド]]
- [[prj-0001:pjr-05qz-pjr-templates-pre-confirm|登録簿の template 18 種と agent の名簿の template を、確定の前に確かめる]]
- [[prj-0001:pjr-yk1c-agent-alias-resolution|agent の別名の解決と記録を実装する]]
