---
specdojo:
  id: prj-0001:pjr-68p7-commit-message-skill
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
  registered_at: "2026-12-27T04:32:22Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-27T06:40:23Z"
  conclusion: commit メッセージの書き方を skill specdojo-commit-message にまとめ、ほかの文書と指示文を参照に置き換えた
  depends_on:
    - PJR-5VSS
  commit_type: feat
---

# PJR-68P7 commit メッセージの書き方を skill に分ける

## 1. 概要

良い題名と本文の書き方を skill にまとめ、executor・オーケストレーター・人が同じ決まりで commit メッセージを書けるようにする。

## 2. 入力

- 利用者の提案（2026-12-27）: commit メッセージの作成は skill として外出ししたほうがよい
- PJR-5VSS が題名を決める仕組みを runner に入れる。その形が決まってから書く

## 3. 完了条件

- commit メッセージの書き方の skill（名前の案は `specdojo-commit-message`）の全文の案がある。題名（その回で変えたことを書く、長さ、type と scope）・本文（なぜ変えたか、採らなかった案）・流し直しのときの書き分け・良い例と悪い例・プロダクトリポジトリ（上流の読み手に通じる言葉で、登録簿の ID と内部の用語を書かない）とプロジェクトリポジトリの違い・`Refs:` の扱いを含む。1 画面で読める長さにする。
- 分担が決まっている。必ず守るもの（重複の検査、長さ、`Refs:`、使えない題名を今の形に戻すこと）は runner に残す。skill を読むかは agent 任せで確実でないため、executor に要る要点は plan で必ず渡す。plan の要点と skill の食い違いを防ぐ方法（同じ元から作る、または検査する）を決めて理由を書く。
- commit の決まりを書いている今の文書（Git ブランチ運用標準の「commit メッセージ規約」、`specdojo-exec-in-session`、オーケストレーターの本文、設定リファレンス）との分担を一覧にし、正本を 1 か所にする。重なる説明は参照に置き換える案を書く。
- 利用者のリポジトリに独自の commit の決まり（commitlint の設定、`CONTRIBUTING.md`、`commit_body_instructions`）があるときは、それを優先する書き方にする。
- 直近のプロダクトの commit 20 件ほどを、skill の決まりで書き直した例を作り、読みやすくなるかを比べる。履歴は書き換えない。
- skill の正本・配布の雛形・オーケストレーターの本文は保護された設定なので、直さずに全文と差分の案を対応結果に書き、報告の `handoff` にも書く。配布の対象に足すときに要る変更（一覧・検査・文書）も書く。
- 変更履歴のファイルと文書の `status` は変えない。変更履歴に書く事項は、対応結果の小節に書く。日英の文書を直したときは、翻訳元のハッシュも更新する。

## 4. 作業内容

| No  | 作業                                         | 担当         | 状態 | メモ                                                                                       |
| --- | -------------------------------------------- | ------------ | ---- | ------------------------------------------------------------------------------------------ |
| 1   | 指摘の場所を読み、今の動きを確かめる         | DEV          | done | 決まりは 4 か所に重なり、runner の本文の指示には「採らなかった案」が無かった               |
| 2   | 直してテストを足す                           | DEV          | done | runner の本文の指示に「採らなかった案の理由」を足し、テストで固定した                      |
| 3   | 検証し、対応結果にまとめる                   | DEV          | done | skill の全文案・分担・差分案・書き直し例を書いた。全件のテストと lint は親の検証で確かめる |
| 4   | skill を置き、文書と検査を同じ commit で直す | orchestrator | open | 保護された設定のため executor は書けない。利用者の承認の後に反映する                       |

## 5. 対応結果

skill `specdojo-commit-message` の全文案と、反映に要る差分案を書いた。skill の置き場とオーケストレーターの本文は保護された設定のため変えていない。文書の参照への置き換えも、skill が無いうちは参照先が無くなるため案に留めた。

変えたファイルは次の 2 つと、この個票である。

- `cli:src/exec/task-repos.ts`: executor への本文の指示に、読み手が疑問に思う別の案を採らなかったときはその理由を書くことを足した。
- `cli:tests/src/exec/task-repos.test.ts`: その指示をテストで固定した。

### 5.1. skill の全文案

置き場は `.agents/skills/specdojo-commit-message/SKILL.md`。

````markdown
---
name: specdojo-commit-message
description: commit メッセージ（題名と本文）を書く・直すときの決まり。自分で commit するとき、commit の文案を利用者に示すとき、executor の報告に題名と本文の案を書くときに使う。題名、本文、流し直しの書き分け、リポジトリごとの違い、Refs の扱い、例を扱う。 Use when writing or revising a commit message, proposing one for approval, or reporting commit subjects and bodies as an executor. Covers subjects, bodies, reruns, differences between product and project repositories, the Refs trailer, and examples.
---

# commit メッセージを書く

runner が自動で作る記帳と統合の commit には使わない。

## 先に確かめる

1. そのリポジトリに独自の決まり（`commit_body_instructions`、commitlint の設定、`CONTRIBUTING.md`）があれば、この skill より優先する。executor は plan の指示を優先する。
2. commit に入る差分を全部読む。題名と本文は、依頼や項目の題名からでなく、差分から書く。
3. 言語は、プロダクトリポジトリでは直近の commit に、プロジェクトリポジトリでは `output_locale` に合わせる。

## 題名

- 形は `<type>(<scope>): <要約>`。scope は、そのリポジトリで使っているときだけ書く。
- type は変更の中身で選ぶ。利用者から見た動きを足すなら `feat`、誤りを直すなら `fix`、文書だけなら `docs`、動きを変えない整理なら `refactor`、当てはまるものがなければ `chore`。
- 要約には、この commit で変えたことを書く。目的や作業の名前、「指摘を直す」「対応する」だけの文にしない。
- 要約は 70 文字以内を目安にし、1 行目の全体で 100 文字を超えない。文末に句点を付けない。
- 1 文に収まらないときは、commit を分けられないかを先に考える。分けられなければ中心の変更を題名に、残りを本文に書く。

## 本文

- なぜ変えたかを先に書き、変えたことの要点を続ける。差分を読めば分かる一覧は書かない。
- 読み手が疑問に思う別の案を採らなかったときは、その理由を書く。
- 確かめていないことを、確かめたように書かない。
- 題名を繰り返さない。1 行は 100 文字以内にし、段落の間を 1 行空ける。

## 流し直し・手直し

- 前の commit との違いを書き、前と同じ題名を使わない。`(run 2)` や「再修正」で区別しない。
- 前の commit へ畳むときは `fixup! <前の題名>` とする。畳むと本文は消えるため、残したい理由は畳む先に書く。

## リポジトリごとの違い

| 置き場       | 読み手                 | 書き方                                                                                           |
| ------------ | ---------------------- | ------------------------------------------------------------------------------------------------ |
| プロダクト   | 上流の開発者と利用者   | 製品の言葉で書く。題名と本文に、登録簿の ID、個票・plan・result などの作業の管理の用語を書かない |
| プロジェクト | 作業の経緯を追う参加者 | 登録簿の ID と管理の用語を使ってよい。ID だけで済ませず、何を変えたかを書く                      |

## Refs の行

関連する登録簿の項目があれば、どちらのリポジトリでも、本文の後に 1 行空けて `Refs: <project-id>:<PJR-XXXX>` を項目ごとに 1 行書く。executor は書かない（runner が足す）。

## executor が報告するとき

`commit_subjects` には要約だけを書く（type と scope は runner が足す）。`commit_bodies` には本文だけを書く。

## 例

悪い例（何を変えたかが分からず、上流の読み手に通じない）:

```text
fix: PJR-AB12 の 2 回目の指摘を直す
```

良い例:

```text
fix: 月末をまたぐ集計で翌月の初日が抜けないようにする

終端の日を含めずに比べていたため、初日の売上が合計に入らなかった。
終端に 1 日を足す案は、時刻付きの記録を余分に数えるため採らなかった。

Refs: prj-0001:PJR-AB12
```
````

Claude Code の入口 `.claude/skills/specdojo-commit-message/SKILL.md` は、frontmatter を上と同じにし、本文を次にする。

```markdown
# commit メッセージを書く

このファイルは Claude Code 用の入口である。手順の本文は持たない。

最初に、リポジトリの根の `.agents/skills/specdojo-commit-message/SKILL.md` を Read で全部読み、その手順に従う。読む前に作業を始めない。読めない場合は作業を始めず、利用者に伝える。
```

### 5.2. 分担と、食い違いを防ぐ方法

| 置き場             | 受け持つこと                                                                                                     |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| runner             | 題名の重なりの検査、1 行目の 100 文字の上限、本文の折り返し、`Refs:` の行、使えない題名を項目の題名へ戻すこと    |
| executor への指示  | その回に変えたことを書く、長さ、読み手に通じる言葉、理由と採らなかった案、言語、前の題名を使わないこと。必ず渡す |
| skill              | 書き方の正本。自分で commit する人とオーケストレーターが読む。executor は読まなくても上の指示で足りる            |
| リポジトリの決まり | `commit_body_instructions`・commitlint・`CONTRIBUTING.md`。skill より優先する                                    |

- 食い違いは、指示と skill の同じ決まりの文を対にしたテストで防ぐ。どちらかの文を変えるか、指示に決まりを足すと落ち、もう一方を見直すことになる。
- 同じ元から指示を作る案は採らない。skill は利用者が書き換えてよい配布物で、置いていないリポジトリもあり、runner の動きがその有無と内容で変わるためである。指示は英語、skill は日本語なので、文の一致だけを比べることもできない。
- このテストは意味の一致までは判定しない。落ちたときに人か agent が両方の文を読む。

skill と同じ commit で足すテスト `cli:tests/templates/commit-message-skill.test.ts` の全文案:

```typescript
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { withProductCommitSubjectPrompt } from "../../src/exec/product-commit-subject.js";
import { productCommitBodyPromptSection } from "../../src/exec/task-repos.js";

const SKILL = "templates/agent-skills/specdojo-commit-message/SKILL.md";

// executor への指示と skill の同じ決まりの対。どちらかの文を変えると落ちる。
// 落ちたら、もう一方の文も同じ意味に直してから、この表を合わせる。
const SUBJECT_RULES: [prompt: string, skill: string][] = [
  ["states what this run actually changed", "この commit で変えたことを書く"],
  ["Write only the description.", "`commit_subjects` には要約だけを書く"],
  ["within 70 characters and do not end it with a period", "70 文字以内を目安"],
  ["do not know this project's task tracking", "題名と本文に、登録簿の ID、個票・plan・result"],
  ["Use the language given for the repository", "直近の commit に"],
];
const BODY_RULES: [prompt: string, skill: string][] = [
  ["Explain why the change was needed", "なぜ変えたかを先に書き"],
  ["If you rejected an alternative", "別の案を採らなかったときは"],
  ["do not write a `Refs:` line", "executor は書かない（runner が足す）"],
  ["Use the language given for the repository", "直近の commit に"],
  ["lines up to 100 characters", "1 行は 100 文字以内にし"],
  ["Do not repeat the subject line", "題名を繰り返さない"],
];
// 書き方でなく報告欄の形の指示。skill には書かない。
const REPORT_FORMAT = "- Omit the entry for a repository you did not change.";

const RERUN_RULE = ["do not reuse an earlier subject", "前と同じ題名を使わない"] as const;

const subjectPrompt = withProductCommitSubjectPrompt("", [
  { name: "app", previousSubjects: ["feat: a"] },
]);
const bodyPrompt = productCommitBodyPromptSection([{ name: "app" }]);

describe("specdojo-commit-message skill and the executor prompt", () => {
  const skill = readFileSync(SKILL, "utf8");

  it.each([
    ["subject", subjectPrompt, SUBJECT_RULES],
    ["body", bodyPrompt, BODY_RULES],
  ] as const)("states the same %s rules", (_kind, prompt, rules) => {
    for (const [inPrompt, inSkill] of rules) {
      expect(prompt).toContain(inPrompt);
      expect(skill).toContain(inSkill);
    }
    const uncovered = prompt
      .split("\n")
      .filter((line) => line.startsWith("- ") && !line.startsWith(REPORT_FORMAT))
      .filter((line) => !rules.some(([inPrompt]) => line.includes(inPrompt)));
    expect(uncovered).toEqual([]);
  });

  it("states the same rule for reruns", () => {
    expect(subjectPrompt).toContain(RERUN_RULE[0]);
    expect(skill).toContain(RERUN_RULE[1]);
  });
});
```

### 5.3. 今の文書との分担

書き方の正本は skill の 1 か所にする。commit を書く場面で agent が直接読み、配布先のリポジトリにも置かれるためである。標準を正本にすると、配布先の agent は package の中の文書まで読みに行くことになる。

| 今の置き場                                       | 今書いてあること                             | これから                                                          |
| ------------------------------------------------ | -------------------------------------------- | ----------------------------------------------------------------- |
| Git ブランチ運用標準「commit メッセージ規約」    | 言語・形・長さ・本文・`Refs:`・例            | skill への参照と、runner の自動 commit を書き換えない決まりを残す |
| `specdojo-exec-in-session` の手順「commit する」 | 言語・type と scope・「なぜ」・`Refs:`       | skill への参照に置き換える                                        |
| オーケストレーターの本文                         | 同上と、過去の commit を書き換えないこと     | skill への参照と、過去の commit を書き換えない決まりを残す        |
| 設定リファレンス「`repos`のキー」                | runner の動きと設定、executor への指示の要約 | runner の動きと設定の正本のまま。指示の要約の 1 行だけ参照にする  |
| prj-0001 の運用メモ                              | 本文は 1 行 100 文字以内                     | skill と重なるため、反映のときに削る                              |

標準の `commit メッセージ規約` の置き換え案（日本語版。英語版も同じ内容に直し、翻訳元のハッシュを更新する）。例のコードブロックは skill にあるため削る。

```markdown
- 人・オーケストレーターが書く commit の題名と本文は、skill `specdojo-commit-message`（`.agents/skills/specdojo-commit-message/SKILL.md`。未配布のリポジトリでは package の `templates/agent-skills/` にある同名の skill）に従います。言語、長さ、`Refs:` の書き方も skill を正本とします。
- `type` は、`commitlint.config.cjs` があるリポジトリでは、その `type-enum` に定義された値だけを使います。
- `exec` 実行に伴う runner の自動 commit（register 状態遷移、worktree の統合など）は、既存の生成規則をそのまま用います。人が書く commit と形式を揃えるために書き換えません。runner がプロダクトへ積む commit の動きと設定は [[specdojo:specdojo-config-reference|SpecDojo設定リファレンス]] を正本とします。
```

`specdojo-exec-in-session` の差分案:

```diff
-- subject と本文は記録の言語で書き、conventional commit の type と scope を保つ。本文に「なぜ」と `Refs: <project-id>:<PJR-XXXX>` を書く。
+- subject と本文は、skill `specdojo-commit-message`（`.agents/skills/specdojo-commit-message/SKILL.md`）に従って書く。
```

オーケストレーターの本文の差分案（正本を直し、`npm run orchestrator:sync` で写す）:

```diff
-- commit メッセージは subject と本文を記録の言語で書き、conventional commit の type と scope を保つ。本文には「なぜ」を書き、関連する登録簿項目があれば `Refs: <project-id>:<PJR-XXXX>`（例: `Refs: prj-0001:PJR-36QG`）を記載する。項目ごとに 1 行とし、過去の commit の書式は書き換えない。
+- commit メッセージを書くときは、skill `specdojo-commit-message`（`.agents/skills/specdojo-commit-message/SKILL.md`）に従う。過去の commit の書式は書き換えない。
```

```diff
-- 記録の言語: `output_locale` の言語。commit の subject と本文、起票する項目の題・説明・個票の本文、結論・理由に使う。
+- 記録の言語: `output_locale` の言語。プロジェクトリポジトリの commit の subject と本文、起票する項目の題・説明・個票の本文、結論・理由に使う。
```

```diff
-`-m` の本文には、commit メッセージの方針（「なぜ」と `Refs: <project-id>:<PJR-XXXX>`）を守って書く。
+`-m` の subject と本文は、skill `specdojo-commit-message` に従って書く。
```

設定リファレンスの差分案（日英とも）:

```diff
-- executor への指示は、本文を上流の読み手に通じる言葉で書き、登録簿の ID・個票・plan・result・SpecDojo の内部の用語と `Refs:` の行を書かないことを求めます。言語や書き方の決まりは `commit_body_instructions` で足します（例: `"Write the body in English."`）。
+- executor への指示は、skill `specdojo-commit-message` のプロダクトリポジトリ向けの書き方と同じ決まりを渡します。リポジトリ固有の言語や書き方は `commit_body_instructions` で足し、そちらを優先します（例: `"Write the body in English."`）。
```

### 5.4. 配布に足すときに要る変更

- 正本と入口の 2 ファイルを置き、`npm run orchestrator:sync` を流す。`templates/` への写しは `specdojo-` で始まる skill を走査して決まるため、同期と配布のコードは変えない。
- 検査: `cli:tests/src/shared/provider-scaffold.test.ts` の `DISTRIBUTED_SKILLS` に、`specdojo-close-check` の次へ `specdojo-commit-message` を足す。前の小節のテストを足す。`description` の長さは既存の検査の対象に入る。
- 文書（日英）: `skill-reference` の表に 1 行、`exec-config-guide` の skill の列挙と「6 つ」を 7 つに、`command-reference-setup` の skill の列挙、`orchestrator-skill-guide` の「項目を進める」に使う場面、前の小節の標準と設定リファレンス。英語版は翻訳元のハッシュも更新する。
- `skill-reference` に足す行: 名前 `specdojo-commit-message`、呼ばれる条件「commit メッセージを書く・直すとき」、扱う範囲「題名・本文・流し直しの書き分け・リポジトリごとの違い・`Refs:`」。
- project リポジトリの skill と `.specdojo/distributed-files.json` は、リリースの後に `npx specdojo update --files-only` で更新する。

### 5.5. 直近の commit の書き直し例

公開されている `develop` の履歴から、merge を除く、登録簿の項目の新しい commit 20 件を選んだ。sandbox から cli の `git log` を読めなかったため、手元だけにある新しい commit は含まない。書き直しは差分でなく、各 run の result と変更履歴の記述をもとにした。前の題名は、どれも `exec(register <ID>):` の接頭辞を除いて示す。

| commit      | 前の題名                                                                    | 書き直した題名                                                                   |
| ----------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `d0fdb57bf` | 人が操作しない同期で、認証の入力の画面を出さない (run 3)                    | fix: Windows で specdojo が先に終わったとき、通信中の Git も止める               |
| `e39831b68` | 人が操作しない同期で、認証の入力の画面を出さない                            | fix: 端末の無い同期では、認証の入力を求めずに失敗させる                          |
| `027a4702e` | プロダクトの commit・merge・ブランチ名の既定を一般的な形に変える            | feat: プロダクトの commit・merge・ブランチ名の既定から、登録簿の ID を外す       |
| `5192fd383` | VS Code のつなぎ直しで、走行中の run を止めない                             | fix: VS Code の再接続で変わる credential.helper の ID を、設定の改変とみなさない |
| `1ab6f6074` | 計画の todo が使うコマンドを、agent の環境で通す                            | fix: カタログと schedule の計画に使う 5 つのコマンドを agent に許可する          |
| `dddecad8b` | 列の再開と親の検証の再開の説明を、実装に合わせる                            | docs: 列の続け方と、親の検証を流し直す条件の説明を、実装に合わせる               |
| `c390ea52c` | review の判定と統合済みの判定の、当てはまりすぎる 3 か所を直す (run 2)      | fix: 理由の付いた差し戻しも読み取り、完了を止める                                |
| `6109ba0df` | review の判定と統合済みの判定の、当てはまりすぎる 3 か所を直す              | fix: fast-forward 後の統合済みの誤判定と、review の判定の誤り 2 件を直す         |
| `356f6a3ac` | 移行の注意の抜けと、README の close の説明を直す                            | docs: 移行の注意の抜けを補い、README の close の説明を実装に合わせる             |
| `bf64bd67f` | 分けたガイドなど 5 文書の重い指摘を直し、日英を突き合わせる                 | docs: 作成・結果・計画のガイドなど 5 文書の説明の誤りを直す                      |
| `8c27f7eb9` | 統合ブランチを作る案内の起点と、GitHub Actions だけの環境の更新の差分を直す | fix: lefthook の無い環境でも、update で検査の道具の差分を示す                    |
| `87d572541` | オーケストレーターの試験のシナリオの期日を、流した日からの相対の日付にする  | test: オーケストレーターの試験の期日を、流した日の 30 日後にする                 |
| `eb82cc8b0` | 概要ガイド・テスト文書の標準・計画と結果のガイドの重い指摘を直す            | docs: 用語の定義を philosophy に集め、テストケースの正本をテストコードに定める   |
| `16a847e1d` | 採点の種類が前回と違うとき、始める前に警告する                              | feat: 前回と違う --target で採点するとき、始める前に警告する                     |
| `87d4b4fa9` | プロダクト文書 7 件の、正本の再掲と言い直しを減らす                         | docs: 設計書 7 件の重複を減らし、定期実行の状態の説明を実装に合わせる            |
| `eee51149a` | Slidev を full から外し、--slidev を非推奨にしてガイドの手順に移す          | feat: devcontainer の full から Slidev を外し、--slidev を非推奨にする           |
| `984f21cf0` | 要修正の完成例 9 件の重い指摘を直す                                         | docs: テストの文書とスライドの完成例 7 件の誤りを直す                            |
| `6fee3164b` | exec の運用ガイドと設定ガイドから章を分け、新しいガイドを 2 つ作る          | docs: 成果物の作成と、exec の結果の判定・再開を、別のガイドに分ける              |
| `32352d000` | 記録用リポジトリを main で始め、統合ブランチを対話で作る案内に改める        | feat: 記録用リポジトリを main で始める手順に、導入の案内を変える                 |
| `9e9516ae4` | 実行記録の認証情報の検査で、接頭辞の付いた名前を見つける                    | fix: DB_PASSWORD のような名前の認証情報も、実行記録から見つけて伏せる            |

本文を付けた例（`5192fd383`）:

```text
fix: VS Code の再接続で変わる credential.helper の ID を、設定の改変とみなさない

Dev Container で VS Code がつなぎ直すと credential.helper が書き直され、
agent が Git の設定を変えたと判定して走行中の run を止めていた。
VS Code の決まった形に限り、server の commit と接続の UUID の違いを無視する。

credential.helper を比較から外す案は、認証のたびに実行されるコマンドの
書き換えを見逃すため採らなかった。

Refs: prj-0001:PJR-XAPV
```

比べた結果:

- 良くなった点: 流し直した 2 組（`e39831b68` と `d0fdb57bf`、`6109ba0df` と `c390ea52c`）は、番号でなく中身で見分けられる。「重い指摘を直す」「当てはまりすぎる 3 か所を直す」は、項目を開かなくても直した対象が分かる。type で、動きの変更と文書だけの変更を分けられる。
- 事実と合わない題名も減る。`984f21cf0` は題名で 9 件とするが、日本語の完成例で変わったのは 7 件だった。
- あまり変わらない点: 元の題名が変更をそのまま述べていたもの（`dddecad8b`・`87d572541`・`16a847e1d`・`eee51149a` など）は、主に接頭辞が変わるだけである。
- 限界: `bf64bd67f` と `984f21cf0` のように多くの文書を直した commit は、1 行では具体的にならない。何をどう直したかは本文に書くか、commit を分ける必要がある。`8c27f7eb9` は独立した 3 点の変更なので、題名には 1 点だけを書いた。残りは本文に書く。

### 5.6. 決めたことと理由

- 名前は案の `specdojo-commit-message` にした。`specdojo-` で始めると配布の対象に自動で入る。
- プロダクトリポジトリで自分が commit するときの言語は、`output_locale` でなく直近の commit に合わせる。runner の決まりとそろえるためで、オーケストレーターの本文の「記録の言語」も合わせて直す案にした。
- プロダクトの commit でも `Refs:` の行だけは残す。追跡に使う決まった行であり、題名と本文を読む妨げにならない。
- `(run N)` は runner が最後の手段として付ける。人と executor は書かない。
- executor への指示に、skill を読むようには書かない。要点は指示で足り、読んだときと読まないときの差を作らないため。

### 5.7. 検証

- skill の案と今の指示を、対の表の 12 組と、対に無い指示が残らないことで確かめた。一時の Vitest で、対の表をテストの案から読み取って同じ判定を行い、通った。テストの案のファイルそのものは、skill を置いた後に初めて流せる。
- skill の `description` が 1,024 文字以内であること、変えた TypeScript の整形が合うことを確かめた。
- 変えたテストと型検査は、親の検証で確かめる。実際の agent が書く本文は確かめていない。

### 5.8. CHANGELOG に書く事項

- 区分「変更」: executor がプロダクトの commit の本文を書くとき、レビューする人が疑問に思う別の案を採らなかった場合は、その理由も書くよう指示するようにしました（PJR-68P7）。
- 区分「追加」（skill を反映したときに載せる）: commit メッセージの書き方の skill `specdojo-commit-message` を配るようにしました。題名・本文・流し直しの書き分け・リポジトリごとの違いを扱い、リポジトリに独自の決まりがあればそちらを優先します。導入済みのリポジトリでは `npx specdojo update --files-only` で追加できます（PJR-68P7）。

### 5.9. 残課題

- 利用者の承認の後に、オーケストレーターが skill・本文・文書・テストを 1 つの feature ブランチで反映する。
- 反映の後に、実際の agent で、題名と本文が決まりどおりになるかを確かめる。

## 6. 関連ドキュメント

- [[prj-0001:pjr-5vss-product-commit-subject-from-change]]
- [[prj-0001:pjr-3kwm-product-commit-body]]
- [[prj-0001:pjr-v83z-orchestrator-skill-criteria-writing]]
- [[specdojo:git-branching-standard]]
- [[specdojo:specdojo-config-reference]]
- [[specdojo:skill-reference]]
