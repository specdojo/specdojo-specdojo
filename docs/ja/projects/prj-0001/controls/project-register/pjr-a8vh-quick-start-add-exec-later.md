---
specdojo:
  id: prj-0001:pjr-a8vh-quick-start-add-exec-later
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: low
  owner: PM
  registered_at: "2026-12-20T07:10:28Z"
  due_on: "2026-12-24"
  completed_at: "2026-12-20T07:38:35Z"
  conclusion: Quick Start に AI の実行設定を後から足すコマンドと場面を書いた。
  derived_from:
    - prj-0002:PJR-KF5F
---

# PJR-A8VH Quick Start の会話の手順に、AI の実行設定を後から足すコマンドを書く

## 1. 概要

対話式 init と config init の後は agent の名簿と exec-defaults が無く exec が止まる。Quick Start は『その後の会話で必要に応じて設定します』とだけ書き、足し方（init --exec --provider `<name>` --project `<id>`）を示していない。

## 2. 入力

- 確かめたこと（prj-0002、0.19.0、2026-12-19、使い捨てのリポジトリ）: 対話式 init（provider と nickname の 2 問）→ config init --project prj-0001 --name … の後は .specdojo/agent-members.yaml と exec-defaults.yaml が無く、exec run --executor-by claude-executor --dry-run が『--executor-by agent nickname not found in agent-members.yaml』で止まる。config scaffold --provider claude を流しても名簿はできない（config scaffold には --exec が無い）。npx specdojo init --exec --provider claude --project prj-0001 を流すと、既にある project と登録簿を残して名簿と exec-defaults が足され、dry-run が sonnet-executor・sonnet-reporter で通る。
- 今の文書: quick-start-guide の会話の手順は『agent への委譲や開発環境は、その後の会話で必要に応じて設定します』。配布の skill specdojo-onboarding には config scaffold --provider と init --exec --provider --project の両方が挙がっている。
- LP（specdojo.org）は prj-0002:PJR-KF5F で、Do の前にオーケストレーターが init --exec --provider claude --project prj-0001 を提案する場面を載せた（PR #7）。文書と LP を揃えたい。担当と期限は prj-0001 の側で決める。
- 仕分け（2026-12-20、specdojo-orchestrator）: 優先度の案は low（今は low）。理由: prj-0002 からの todo。Quick Start の会話の手順に、AI の実行設定を後から足すコマンドを書く。受け付ける。担当 PM・期限 2026-12-24（indie）。

## 3. 完了条件

- cli の `docs/ja/specdojo/guides/quick-start-guide.md` の会話の手順で、「agent への委譲や開発環境は、その後の会話で必要に応じて設定します」の箇所に、AI に作業を任せる設定（agent の名簿と `exec-defaults.yaml`）を後から足すコマンド `npx specdojo init --exec --provider <name> --project <project-id>` と、それが要る場面（`exec run` が「agent nickname not found in agent-members.yaml」で止まるとき）を、オーケストレーターが提案する対話の例として書く。
- `config scaffold --provider` との違い（scaffold は provider の設定のファイルを置くが名簿は作らない）を 1 行で書く。事実はコマンドの `--help` と実装で確かめ、確かめた結果を個票の対応結果に書く。
- LP（specdojo.org、prj-0002:PJR-KF5F）が載せた場面（Do の前にオーケストレーターが `init --exec --provider claude --project prj-0001` を提案する）と食い違わない言い方にする。LP は直さない。
- onboarding の skill（`.agents/skills/specdojo-onboarding/SKILL.md`、保護された設定）に同じ案内が要るかを確かめ、要るなら足す文の案を対応結果に書く（skill は直さない）。
- 検査: cli で `npm run lint:md`、`npm run lint:fm` を通す。`npm test` は親の検証で通す。
- CHANGELOG は変えない。対応結果の「CHANGELOG に書く事項」の小節に区分と行の文案を書く。

- 2 回目（2026-12-20 のオーケストレーターの確かめ）: 1 回目で足した対話の例が引用（`>` の行）で書かれている。`.github/instructions/markdown.instructions.md` の「対話コードブロック（chat）」に従い、quick-start-guide のほかの対話の例と同じく ` ```chat ` のコードブロックに直す（話者は `オーケストレーター:`、必要なら `あなた:` の発言も足して、どの場面で提案するかが分かるようにする）。中身の文と、一般形・`config scaffold` との違いの文はそのままでよい。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                  |
| --- | -------------------------------------------- | ---- | ---- | ------------------------------------- |
| 1   | Quick Start と設定方法を確認し、会話例を追加 | PM   | done | CLI のヘルプと実装を確認              |
| 2   | onboarding と CHANGELOG の扱いを確認         | PM   | done | skill の追記案と CHANGELOG 文案を記録 |
| 3   | 対話例の表示形式を修正                       | PM   | done | 引用を `chat` コードブロックに変更    |

## 5. 対応結果

- Quick Start に Do の前の提案例、一般形、名簿が見つからない場合の案内と scaffold との違いを追加した。対話例は `chat` コードブロックに修正した。
- `init --help` は `--exec` を executor・reporter の設定と説明する。`src/init/init.ts` は名簿と既定値を生成する。`config scaffold --help` は provider テンプレートの配置を示し、`src/shared/provider-scaffold.ts` は名簿を別途定義するよう案内する。
- onboarding の skill は両コマンドを挙げるが違いとエラー時の案内がないため追記が望ましい。文案: 「`config scaffold --provider` は provider 設定を配置し、名簿は作らない。`exec run` で agent nickname が見つからない場合は `init --exec --provider <name> --project <project-id>` を提案する。」保護設定のため変更していない。

### CHANGELOG に書く事項

- 区分: Fixed。文案: Quick Start に AI の実行設定を後から追加する手順を明記。

オーケストレーターの確かめ（2026-12-20）: quick-start-guide に、オーケストレーターが init --exec --provider claude --project prj-0001 を提案する場面を chat のコードブロックで足し、一般形と config scaffold --provider では名簿ができないことを書いた。init --help に --exec・--provider があり、config scaffold --help の --provider は provider の雛形を写すだけであることを確かめた。cli の develop に --no-ff で取り込んだ。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
