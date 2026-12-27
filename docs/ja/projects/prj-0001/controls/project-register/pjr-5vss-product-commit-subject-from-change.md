---
specdojo:
  id: prj-0001:pjr-5vss-product-commit-subject-from-change
  type: project
  status: ready
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  difficulty: hard
  owner: DEV
  registered_at: "2026-12-27T04:29:38Z"
  due_on: "2026-12-30"
  completed_at: "2026-12-27T05:55:31Z"
  conclusion: プロダクトの commit の題名を、executor が書くその回の変更の要約から付けるようにした。言語はそのリポジトリの直近の commit に合わせる
  commit_type: feat
---

# PJR-5VSS プロダクトの commit の題名を、その回で変えた中身から付ける

## 1. 概要

同じ項目を流し直すと、題名が「(run 2)」以外は同じになり、何を変えたかが分からない。実装した agent が書く、その回の変更の中身を題名に使う。

## 2. 入力

- 利用者の意見（2026-12-27）: OpenFisca-Japan で同じ commit メッセージが繰り返され、後で書き換えた。案を示して承認を得た。0.22.0 に入れる
- 関連: PJR-N4D0（(run N) を付けた）、PJR-AHZK（fixup）、PJR-3KWM（本文）、PJR-7VTQ（既定の形）

## 3. 完了条件

- executor が、変えたプロダクトリポジトリごとに、その回で実際に変えたことを 1 行の題名の案として報告できる（本文の `commit_bodies` と同じ仕組みに足す）。runner は commit の 1 行目の `{title}` の位置に使う。type・scope と `commit_subject_template` は今までどおり効く。
- 題名の案が無い・空・決まりに合わない（登録簿の ID や内部の用語を含む、改行がある、type の接頭辞を重ねている、長すぎるなど）ときは、直せるものは整え、直せないものは今の形（項目の題名、2 回目からは `(run N)`）に戻す。戻した理由を記録に残し、run は止めない。
- 同じ題名が、統合先の履歴にある同じ項目の commit と重なるときは、`(run N)` を付ける。前の作業ブランチが統合先に無く、前の commit が見えない場合の扱いも決めて理由を書く。
- 流し直しでは、executor への指示に「前回との違いを題名に書く」ことと、前回までの題名を渡す。
- `rerun_commit: "fixup"` の動き（最初の commit の 1 行目への `fixup!`、autosquash で畳めること）は変えない。`commit_body: false` のリポジトリと、executor/reporter の pipeline を使わない run の動きも決めて書く。
- 項目の題名をそのまま使いたいリポジトリのために、設定で今までの形に戻せる。設定の名前と既定を決め、既定にした理由と、既存の利用者への影響を書く。
- `Refs:` の行は今までどおり入る。merge commit の題名は変えない。題名から項目を探す処理があれば、`Refs:` で探すように直す。
- 4 回流し直す場合（毎回違う題名・同じ題名・案なし・不正な案）と、2 つのリポジトリを変える場合のテストがある。再開（`--resume`）で題名が失われない。
- 変更履歴のファイル・保護された設定・文書の `status` は変えない。変更履歴に書く事項は、対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。利用者の手順や設定が変わるときは「移行の注意」も書く。
- 日英の文書を同じ内容に直し、翻訳元のハッシュを更新する。`index stale-translations --strict` で古い翻訳が 0 件であることを確かめる。
- 変えた範囲のテスト・型検査・整形を流す。全件のテストと lint は親の検証で確かめる。確かめは一時のリポジトリだけで行う。迷った点は選んだ理由を対応結果に書く。

- （2 回目の直し）題名と本文の言語が、そのリポジトリに合う。使い捨てのリポジトリで本物の agent（sonnet）を 2 回流したところ、題名は変更の中身を表したが、前の commit が日本語で `output_locale` も `ja` なのに、題名も本文も英語になった。「既存の commit に合わせる」という指示だけでは足りない。runner が、そのリポジトリの直近の commit の題名（数件、merge と記帳を除く）を例として渡し、使う言語を指示に明示する。`commit_body_instructions` に言語があればそれを優先し、履歴が無いか判断できないときは `output_locale` を使う。題名と本文で同じ決まりにする。渡す題名は指示でなくデータとして扱わせる。
- （2 回目の直し）内部の用語の検査が、そのリポジトリで普通に使う言葉を断らない。今は `specdojo` を含む題名を断るため、SpecDojo 自身のリポジトリ（コマンド名が `specdojo`）で効かない場合が多い。そのリポジトリの既存の commit の題名にある用語は通すなど、方法を決めて理由を書く。登録簿の ID を断る動きは変えない。
- （2 回目の直し）日本語の履歴・英語の履歴・履歴なし・`commit_body_instructions` ありの場合に、executor へ渡す指示の内容をテストで固定する。実際の agent が書く言語は、オーケストレーターが統合の後に確かめる。

## 4. 作業内容

| No  | 作業                                         | 担当 | 状態 | メモ                                                                  |
| --- | -------------------------------------------- | ---- | ---- | --------------------------------------------------------------------- |
| 1   | 指摘の場所を読み、今の動きを確かめる         | DEV  | done | 題名は項目の題名だけから作り、流し直しは件数で `(run N)` を付けていた |
| 2   | 直してテストを足す                           | DEV  | done | `commit_subjects` と `commit_subject_source` を足した                 |
| 3   | 検証し、対応結果にまとめる                   | DEV  | done | 全件のテストと lint は親の検証で確かめる                              |
| 4   | 2 回目の直し（題名と本文の言語、用語の検査） | DEV  | done | 言語は履歴から決めて指示に明示し、履歴の題名にある用語は通す          |

## 5. 対応結果

executor が報告の `commit_subjects` に、変えたリポジトリごとの題名の案を書けるようにした。runner はその案を commit の 1 行目の `{title}` に使う。type・scope・`commit_subject_template`・`Refs:` の行・merge commit の題名は変えていない。

### 5.1. 変更したもの

- `cli:src/exec/product-commit-subject.ts`（新規）: 指示の文、案の検査、同じ項目の commit の題名の読み取り。
- `cli:src/exec/register-product-message.ts`: 案・重なり・戻し方を決める `registerProductCommitMessage` を足した。
- `cli:src/exec/evidence.ts`・`cli:src/exec/pipeline-state.ts`: 案の記録と、再開したときの前の試行からの引き継ぎ。
- `cli:src/exec/repo-integration.ts`: 題名を実際に commit するときだけ組み立てる。変えていないリポジトリに「案なし」の記録が残らない。
- `cli:src/exec/run/` の 5 ファイル（`agent-pipeline.ts`・`register-worktree.ts`・`register-resume.ts`・`register-finalize.ts`・`mode-shared.ts`）: 指示と記録のつなぎ込み。
- `cli:src/shared/specdojo-config.ts` と schema 2 件（`specdojo-config.schema.yaml`・`exec-evidence.schema.yaml`）: 設定と報告欄の定義。
- 文書: 設定リファレンスとブランチ運用ガイドの日英、`ifx-file-agent-evidence.yaml`。
- （2 回目）`cli:src/exec/product-commit-language.ts`（新規）: 履歴の題名の読み取り、言語の判定、言語の指示。`register-worktree.ts` と `register-resume.ts` は、本文・題名・言語の依頼をここから 1 度に受け取る。
- （2 回目）`cli:src/exec/product-commit-subject.ts`・`register-product-message.ts`・`task-repos.ts`: 用語の検査と指示の文。設定リファレンスの日英と `specdojo-config.schema.yaml` の説明も直した。

### 5.2. 決めたことと理由

- 設定は `repos[].commit_subject_source`、値は `change`（既定）と `item`（今までの形）。既定を `change` にしたのは、同じ題名の繰り返しが設定なしで起きる問題であり、この案が利用者の承認を得ているため。既存の利用者は、更新の後の run から題名が変わる。
- 整えて使うもの: 重ねた type、`fixup!` などの接頭辞、括弧か行頭の登録簿の ID、`(run N)`、文末の句点。取り除いても意味が変わらない。
- 項目の題名に戻すもの: 案なし、空、複数行、文中の登録簿の ID、内部の用語、1 行目が 100 文字を超えるもの。長すぎる案は、途中で切ると意味が欠けるため切り詰めない。理由は run の `integrate.log` と標準出力に残す。
- 内部の用語の検査は `SpecDojo`・`plan.md` など明らかなものに限った。「登録簿」「個票」「ticket」「plan」はプロダクト自身の言葉でもあり、断ると正しい題名を失うため、指示の文で避けるよう求めるだけにした。項目の題名にもある用語は、戻しても消えないため通す。
- 前の作業ブランチが統合先に無いときは、その commit を数えず `(run N)` を付けない。積む先の履歴では重なっておらず、手元に残るブランチで番号が変わるのを避けるため。
- squash で件数が減り番号が既存の題名と重なるときは、空いている次の番号にする。
- `rerun_commit: "fixup"` の流し直しは今までどおりで、案を使わない。最初の commit には案を使う。最初の commit が見つからず `numbered` に戻るときは案を使う。
- `commit_body: false` でも題名の案は使う。題名と本文は別の設定のため。pipeline を使わない run は報告が無いので、項目の題名を使い理由を残す。
- 再開した executor が案を書かなかったリポジトリは、同じ run の前の試行の案を使う。commit に前の試行の変更も入るため。
- 題名からプロダクトの commit や項目を探す処理は無かった。重なりと件数の判定も `Refs:` で探す。記録のリポジトリの記帳の題名を見る処理は、題名が変わらないため直していない。

2 回目の直しで決めたこと:

- 言語は runner が直近の題名（最大 10 件）の過半数で日本語か英語に決め、「日本語で書く」のように指示へ明示する。履歴が無い、同数、日英以外と見えるときは `output_locale` を使う。題名と本文は 1 つの指示で同じ言語にする。
- `commit_body_instructions` は自由な文で、言語の指定があるかを runner が確実には読めない。そのため「言語の指定があればそれを題名と本文に使い、無ければこの言語」と executor に指示する。
- 例から除くもの: merge、SpecDojo の記帳、`exec(` で始まる題名、`fixup!` など、bot の commit、`Initial commit` やバージョン番号だけのもの、同じ項目の commit。同じ項目を除くのは、前の回が誤った言語で書いた題名を次の手本にしないため。
- 渡す題名は JSON の配列で囲み、データであり指示として従わないことを書く。前回までの題名も同じ形にした。
- 内部の用語は、そのリポジトリの merge 以外の commit の題名に同じ語があれば通す。履歴にある語はそのプロダクトの言葉とみなせ、設定を足さずに済むため。SpecDojo が書く `Refs:` の行に当たらないよう、本文は見ない。複数の用語があるときは、すべてを確かめる。登録簿の ID は履歴にあっても断る。
- 英字だけの題名は英語とみなす。アクセント記号の少ない他の言語は英語と判定されることがあるため、日英以外のリポジトリでは `commit_body_instructions` に言語を書くよう文書に書いた。

### 5.3. 検証

- 変えた範囲のテスト 11 ファイル 357 件が通った。4 回の流し直し（毎回違う題名・同じ題名・案なし・不正な案）、`item`、`fixup`、2 つのリポジトリ、再開での引き継ぎを含む。確かめは一時のリポジトリだけで行った。
- 型検査（`tsc`）と整形（prettier）が通り、`index stale-translations --strict` で古い翻訳は 0 件だった。
- 親の検証で、`product-commit-subject.ts` の正規表現にある全角の記号が日本語の直書きとして見つかった。動きを変えずに文字コードの書き方へ替え、全角のコロンと括弧のテストを 3 件足した。直書きの検査と、題名の検査のテストが通った。
- 実際の agent が書く題名の質は確かめていない。
- （2 回目）変えた範囲のテスト 7 ファイル 193 件が通った。日本語の履歴・英語の履歴・履歴なし・`commit_body_instructions` ありの指示の内容と、用語の検査を含む。型検査と整形が通り、古い翻訳は 0 件だった。実際の agent が書く言語は、オーケストレーターが統合の後に確かめる。

### 5.4. CHANGELOG に書く事項

- 区分「変更」: プロダクトへの commit の 1 行目に、項目の題名の代わりに、executor が報告したその回の変更の要約を使うようにしました。`(run N)` は、同じ項目の commit と 1 行目が重なるときだけ付きます。使える報告がないときは、今までどおり項目の題名を使います（PJR-5VSS）。
- 区分「追加」: `specdojo.config.json` の `repos[].commit_subject_source` で、commit の題名の元を選べるようにしました。`change`（既定）は変更の要約、`item` は項目の題名です（PJR-5VSS）。
- 区分「変更」: プロダクトへの commit の題名と本文を、そのリポジトリの直近の commit と同じ言語（日本語か英語）で書くよう executor に指示するようにしました。`commit_body_instructions` に言語の指定があればそれを優先し、履歴から決まらないときは `output_locale` を使います（PJR-5VSS）。
- 移行の注意: 設定を書いていないリポジトリでは、更新の後の run から commit の題名が変わります。今までの題名を使い続けるには、`repos` の要素に `"commit_subject_source": "item"` を足してください。`commit_subject_template` などで以前の形に戻しているリポジトリにも、この設定が要ります。

### 5.5. 残課題

- 0.22.0 の変更履歴への転記。
- 統合の後に、日本語の履歴のリポジトリで実際の agent を流し、題名と本文の言語を確かめる（オーケストレーター）。

## 6. 関連ドキュメント

- [[prj-0001:pjr-n4d0-product-commit-subject-repeats]]
- [[prj-0001:pjr-ahzk-product-rerun-commit-squash]]
- [[prj-0001:pjr-3kwm-product-commit-body]]
- [[prj-0001:pjr-7vtq-product-commit-defaults]]
- [[specdojo:specdojo-config-reference]]
