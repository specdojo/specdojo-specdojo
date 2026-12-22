---
specdojo:
  id: prj-0002:pjr-z6nm-lp-english-version
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0002:pjr-index
  item_type: todo
  item_status: open
  priority: medium
  owner: BA
  registered_at: "2026-12-22T22:39:30Z"
  due_on: "2026-12-31"
  derived_from:
    - prj-0001:PJR-CYHR
---

# PJR-Z6NM landing page の英語版を作る

## 1. 概要

landing page の全ページの英語版を、prj-0001 の用語集・翻訳標準とレビューの手順（opus が訳し fable が確かめる）で作る

## 2. 入力

- 2026-12-23 に indie が、prj-0001 の用語集の共有・翻訳標準・opus の翻訳と fable の確認など、prj-0001 の手法を伝えて依頼するよう指示した。進め方は landing page に合わせて prj-0002 の側で変えてよい
- 用語集: `cli:docs/ja/product/010-business-specs/060-glossary/gl-*.yaml`（`term` が日本語、`englishName` が訳）。landing page にだけ出る語は訳を決めて一覧にし、用語集に足す案として prj-0001 へ返す
- 翻訳標準: `cli:docs/ja/specdojo/standards/translation-standard.md`。訳した文書の例は `cli:docs/en/specdojo/`
- `cli` は `../specdojo-cli` のことで、`feature/v0.20.0-i18n` ブランチの版を使う。2026-12-23 の時点では push していないため、手元で `git -C ../specdojo-cli show 'feature/v0.20.0-i18n:<path>'` で読む。prj-0002 の設定に `cli` の宣言が無いので、宣言を足すか写しを使うかを着手の前に決める
- 用語集と翻訳標準は prj-0001:PJR-V7G0 で訳語をそろえ直している最中のため、その直しが入った版を使う
- 手順 1: 訳す前に用語を決める。売り文句など人の判断が要る語は、案を付けて利用者に確かめる。後で語を変えると直す量が増える
- 手順 2: 1〜2 ページを試しに訳して利用者に見てもらい、その後に残りを訳す
- 手順 3: 訳すのは `opus-executor`、レビューは `fable-executor` とし、別の項目に分ける。利用上限で同じ agent に替わらないよう `--on-rate-limit stop` を付ける
- 手順 4: レビューは、原文との 1 文ずつの照合（主体・動作・強さ・条件・例外・数値・範囲・抜け・足しすぎ）、英語だけの通読、直した差分の原文との再照合の順に行い、意味の誤りは原文・直す前・直した訳を表に残す。元の手順は prj-0001:PJR-480W、実例は prj-0001:PJR-EG5Q
- 手順 5: 最後に、日本語の残り（画像の文字・代替テキスト・title と description を含む）・訳語のばらつき・リンク切れを全ページで機械的に調べる
- 確かめること: 日本語版と英語版を行き来でき、日本語版の表示は変わらない。機能の範囲や約束の強さが日本語版と同じで、足していない。整形・lint・型検査・ビルドが通る
- 売り文句は 1 文ずつの直訳にこだわらず、約束の中身を変えない範囲で自然な英語にする
- SpecDojo の英語の文書は、ready の 135 件の英訳とレビューが終わり、draft を続けて訳している。まだ公開していないため、英語版から文書へのリンクの扱いと公開の時期を利用者と決める
- 仕分け（2026-12-23、collab-a）: 優先度の案は medium（今は medium）。理由: 着手する。担当 BA、期限 2026-12-31。cli の宣言の扱いと、英語版から文書へのリンク・公開の時期は着手の前に決める

## 3. 完了条件

- specdojo-lp に英語版のページ（`/en/`）があり、日本語版の 11 の節（Hero から Closing まで）のすべてに対応する英語の節がある。
- 英語版の `html` の `lang` が `en` で、title・description・画像の代替テキストが英語である。
- 日本語版と英語版のヘッダーに言語の切り替えがあり、互いに行き来できる。
- 日本語版の表示は、言語の切り替えを足した部分を除いて変わらない。統合の前後の build の出力の差分で確かめる。
- 英語版の訳語は、prj-0001 の用語集の `englishName` にそろえる。用語集に無い LP だけの語は訳語の一覧にして対応結果に残し、prj-0001 へ用語集に足す案として返す。
- 英語版は、機能の範囲・約束の強さ・条件・数値が日本語版と同じで、日本語版に無いことを足していない。売り文句は、約束の中身を変えない範囲で自然な英語にしてよい。これは fable-executor のレビューの記録（原文との 1 文ずつの照合の結果と、意味の誤りの「原文・直す前・直した訳」の表）で確かめる。
- 全ページを機械的に調べ、英語版に日本語の文字が残っていないこと、訳語のばらつきとリンク切れが無いことを確かめる。
- 英語版から文書へのリンクの扱いは、着手の前に起票する question の決定に従う。決まるまでは _UNDECIDED_ とする。
- specdojo-lp の format-check・lint-md・lint-ts・typecheck・build が親の検証として通る。executor には流させない。
- specdojo-lp の `CHANGELOG.md` は項目では変えず、追加する行の区分と文案を個票の対応結果に書く。
- 公開（Cloudflare への反映）はこの項目に含めない。

## 4. 作業内容

| No  | 作業                                                                      | 担当           | 状態 | メモ                                        |
| --- | ------------------------------------------------------------------------- | -------------- | ---- | ------------------------------------------- |
| 1   | 着手の前の 2 点（用語集の参照の仕方、文書へのリンクと公開の時期）を決める | PO             | open | question で決める                           |
| 2   | LP の語の訳語の一覧を作り、売り文句は案を付けて利用者に確かめる           | BA             | open | -                                           |
| 3   | Hero と Problems を試しに訳し、利用者に見てもらう                         | opus-executor  | open | 子の todo、`--on-rate-limit stop`           |
| 4   | 残りの節を訳す                                                            | opus-executor  | open | 子の todo、`--on-rate-limit stop`           |
| 5   | 原文と 1 文ずつ照合してレビューする                                       | fable-executor | open | 訳とは別の子の todo、`--on-rate-limit stop` |
| 6   | 全ページを機械的に調べ、close の前に実物で確かめる                        | BA             | open | -                                           |
| 7   | LP だけの語の訳語を、用語集に足す案として prj-0001 へ返す                 | BA             | open | -                                           |

## 5. 対応結果

_TODO_: 完了時に、実施内容・成果物・残課題を記載する。未完了の場合は `-` とする。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
