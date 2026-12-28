---
specdojo:
  id: prj-0001:pjr-j54e-kata-confirm-command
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
  registered_at: "2026-12-28T00:34:24Z"
  due_on: null
  completed_at: "2026-12-28T02:37:30Z"
  conclusion: 人が確定した型をまとめて ready に上げ、確定した人・時刻・根拠を残す kata confirm を足した。0.23.0 に入る
  commit_type: feat
  commit_scope: kata
---

# PJR-J54E 型の確定を、承認した人と根拠を残してまとめて行うコマンドを足す

## 1. 概要

型の rulebook・recipe・sample・template の status を、人の承認を記録しながら ready に上げる。

## 2. 入力

- 由来: 2026-12-28、indie が「オーケストレーターが script を書いて実行している部分は specdojo コマンドに取り込んだほうがいい」と述べ、案を承認した
- 入れる版: 0.23.0
- 使う場面: 確定前の型が 61 種あり、Fable のレビューの後に、indie が組ごとに確定する。今は、型ごとに最大 4 ファイル（英語版もある）の `status` を手で直すしかない
- 確定（`ready`）は人だけが判断する決まりである（[[specdojo:document-metadata-standard]] の「成果物の値制約」、[[specdojo:exec-human-finalize-standard]]）。コマンドは人の判断を記録する道具で、判断を代わりにしない

## 3. 完了条件

- 型の名前を 1 つ以上渡すと、対応する rulebook・recipe・sample・template のうち確定前のものを `ready` に上げる（案: `specdojo kata confirm <型>... --by <人> --ref <PJR-XXXX>`）。
- 承認した人は、名簿の人に限る。agent の名前と、agent の実行の環境からは拒む。根拠の項目は必ず要る。
- 次があるときは、上げずに理由とファイルを示す: 本文に残る `_CONTEXT_`・`_UNDECIDED_`・`_TODO_`（説明のためのコードの中は除く）、廃止した型、Frontmatter の宣言と実在するファイルの食い違い。複数を渡したときに一部だけ上げるか、全部やめるかを決め、理由を書く。
- 採点の記録があれば、合格していない・記録の後に変わったことを警告する。止めない。
- 誰が、いつ、何を根拠に、どのファイルを確定したかが、後から引ける。置き場所は、今ある記録の仕組みに合わせて決める。
- 英語版の `status` の扱いを決めてある（日本語版が正本である）。
- 型がプロダクトのリポジトリにある構成でも動く。`--dry-run` で、上げるファイルと止まる理由の一覧を見られる。
- 機能の名前・引数は案である。今あるコマンドの作りと名前の付け方に合わせて決め、変えた場合は理由を対応結果に書く。
- コマンドリファレンス（日本語と英語）とヘルプに書いてある。英語版の翻訳元のハッシュを更新してある。
- 上の場合分けを、テストで確かめてある。使い捨てのリポジトリで実際に動かした結果を、対応結果に書いてある。
- `CHANGELOG.md`・保護された設定・文書の `status` は変えない。対応結果に「CHANGELOG に書く事項」の小節を作り、区分と文案を書く。
- 全件のテストと lint は親の検証で確かめるため、executor は流さず、報告の `validations` にも載せない。

## 4. 作業内容

| No  | 作業                                   | 担当 | 状態 | メモ                                                                                               |
| --- | -------------------------------------- | ---- | ---- | -------------------------------------------------------------------------------------------------- |
| 1   | 由来の項目の対応結果を読み、再現を試す | DEV  | done | 由来は対話での承認のため、代わりに今の記録・採点・翻訳・名簿の仕組みを読み、置き場所と名前を決めた |
| 2   | 直してテストを足す                     | DEV  | done | `specdojo kata confirm` と統合テスト 15 件を足した                                                 |
| 3   | 対応結果にまとめる                     | DEV  | done | 決めたこと・実行結果・申し送り・CHANGELOG の文案を書いた                                           |

## 5. 対応結果

`specdojo kata confirm <kata...> --by <name> --ref <PJR-XXXX> [--project <id>] [--dry-run]` を足した。名前と引数は案のままである。

### 5.1. 実施内容

- 実装は `cli` の `src/kata/confirm.ts` と `src/kata/command.ts`。ヘルプの文も入れた。
- テストは `tests/src/kata/confirm.integration.test.ts`（15 件）と、雛形の `tests/helpers/kata-confirm-fixture.ts`。コマンドの形の控え `command-shape.snapshot.json` と、`tests/src/kata/command.test.ts` のサブコマンドの一覧に項目を足した。
- 文書は、コマンドリファレンス（セットアップ）、ディレクトリ構成リファレンス、plan/result ライフサイクルガイド、翻訳記述の標準の日本語版と英語版。英語版の `translated_from` を更新した。

### 5.2. 決めたこと

- **複数の型を渡したとき**: 1 つでも止まる理由があれば、全部やめる。承認は渡した組に対して与えられるため、一部だけ上げると、記録の範囲と承認の範囲が食い違う。止まった型を外して渡し直せば、残りを確定できる。
- **承認した人**: 名簿の `type: human` に限る。agent・予約された名前・名簿に無い名前は拒む。`SPECDOJO_AGENT_ROLE` のある環境は、CLI の入口と関数の中の両方で拒む。
- **根拠**: その project の登録簿に実在し、`rejected` でない項目に限る。
- **目印**: 完了条件の「目印が残る」は、オーケストレーターの指示（2026-12-28）で次の意味に読み替えた。段落か箇条書きの先頭に `_CONTEXT_:` があれば、どの種類でも止める（[[specdojo:document-metadata-standard]] の禁止事項）。`_UNDECIDED_:` と `_TODO_:` は、rulebook の段落か箇条書きの先頭にあるもの（型そのものの未決）だけを止める。recipe・sample・template のものは例の内容や記入欄なので止めない（[[specdojo:sample-authoring-standard]] は未確定の事項に目印を付けるよう求めている）。文の途中とコードの中は数えない。段落の判定は `lint:fm` の `_CONTEXT_:` の検査と同じく、Markdown を解析して行う。
- **記録の置き場所**: project の `execution/kata/confirmations/<UTC>-<乱数>.json`。止めた記録などと同じ、1 回 1 ファイルで上書きしない作りに合わせた。型の名前やパスで検索して引く。登録簿のイベントは状態の変化だけを扱うため、使わなかった。
- **英語版**: `status` は変えない。日本語版が正本で、訳は別に確かめるためである。日本語版の `status` が変わるとハッシュも変わるため、直前まで原文と合っていた訳だけ `source_hash` を付け替える。古い訳のハッシュは触らない。[[specdojo:translation-standard]] は `source_hash` だけを合わせることを禁じているため、この場合を例外として日本語版と英語版に 1 文で書いた。
- **commit**: しない。型と記録が別のリポジトリになることがあるため、人が commit する。

### 5.3. 使い捨てのリポジトリで動かした結果

project と、型を持つプロダクトのリポジトリを、一時の置き場に Git リポジトリとして 2 つ作り、CLI の入口から動かした。統合テスト 15 件はすべて通った。

| 場合                                                    | 結果                                                                                              |
| ------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| 1 つの型を確定する                                      | 4 ファイルが `ready` になり、記録が project 側に 1 件できた。もう一度流すと `Nothing to confirm.` |
| 英語版がある                                            | `status` は `draft` のまま。原文と合っていた訳だけハッシュが変わり、古い訳は変わらない            |
| 目印・廃止・食い違いがある                              | 理由とファイルをすべて示し、何も変えずに終了コード 1                                              |
| `--dry-run`                                             | 上げるファイルと止まる理由を示し、何も変えない                                                    |
| 採点が不合格・採点の後に変更・宣言が未判断              | 警告を 3 件出し、確定は続けた                                                                     |
| agent・名簿に無い人・不正な根拠・根拠なし・agent の環境 | すべて拒んだ                                                                                      |

あわせて、今の実物の型を一時の置き場へ写し、rulebook が `draft` の 61 種をまとめて `--dry-run` にかけた。目印の条件を直した後の結果は次のとおりである。この下見は CLI の入口ではなく、同じ処理の関数 `confirmKata` を一時のテストから呼んだ。

- 止まる型は `dmd-index` の 1 種だけである。理由は、rulebook の 23 行目の箇条書きが `_UNDECIDED_:` で始まり、recipe と template の要否が未判断だと書いていることである。
- 残りの 60 種には止まる理由が無く、まとめて渡すと 149 ファイルを上げ、英語版 146 件のハッシュが追従する。
- 警告は 9 件で、すべて recipe が未判断（`undecided`）というものだった。型は `nfr-availability`・`nfr-index`・`nfr-integrity`・`nfr-maintainability`・`nfr-operations`・`nfr-performance`・`nfr-reliability`・`nfr-security-safety`・`nfr-usability` である。
- 宣言とファイルの食い違いと、廃止した型は無かった。

この下見の写しには採点の記録を含めていないため、実物の型に出る採点の警告の数は確かめていない。

### 5.4. 申し送り

- `dmd-index` を確定するには、rulebook に残る recipe と template の要否の未決を、先に人が判断して解消する必要がある。
- rulebook の無い型（`pjr-*-template`、`dct-*-template` など）は、このコマンドでは確定できない。
- 確定すると内容のハッシュが変わるため、`grade --changed-only` は確定した型を選び直す。手で直したときと同じである。記録の `previous_content_hash` が、採点したときの内容と対応する。

### 5.5. CHANGELOG に書く事項

- 区分: Added
- 文案: `specdojo kata confirm <kata...> --by <name> --ref <id>` を追加。人が確定した型の rulebook・recipe・sample・template をまとめて `ready` に上げ、確定した人・時刻・根拠・ファイルを `execution/kata/confirmations/` に記録する。下書きへの指示（`_CONTEXT_:`）、rulebook に残る未決（`_UNDECIDED_:`・`_TODO_:`）、廃止した型、宣言とファイルの食い違いが 1 つでもあれば、何も変えずに理由を示す。sample などが例として持つ `_UNDECIDED_` では止めない。`--dry-run` で先に確かめられる。

## 6. 関連ドキュメント

- [[specdojo:document-metadata-standard]]
- [[specdojo:exec-human-finalize-standard]]
- [[specdojo:translation-standard]]
- [[specdojo:command-reference-setup]]
- [[specdojo:directory-layout-reference]]
- [[specdojo:plan-result-lifecycle-guide]]
