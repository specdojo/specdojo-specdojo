---
specdojo:
  id: prj-0001:pjr-wa1v-notice-yaml-based-on-check-0-23
  type: project
  status: draft
  rulebook: specdojo:pjr-rulebook
  part_of:
    - prj-0001:pjr-index
  item_type: todo
  item_status: done
  priority: medium
  registered_at: "2026-12-29T23:47:13Z"
  completed_at: "2026-12-29T23:52:58Z"
  conclusion: 0.23.0 の検査で based_on のエラーは 0 件だった。直すものは無い
---

# PJR-WA1V YAML の文書の based_on を、カタログの depends_on の範囲に合わせる

## 1. 概要

0.23.0 で、`catalog validate` が、YAML の文書（根か `x-spec-meta` にメタ情報を持つもの）の `based_on` も Markdown と同じ範囲で検査するようになった。解決できない ID、自分自身の ID、カタログの `depends_on` をたどった範囲の外の成果物を書いた文書はエラーになる。

## 2. 入力

- specdojo 0.23.0 の移行のお知らせ `notice:yaml-based-on-check-0-23` から起票した（この印で同じお知らせを 2 回は起票しない）

## 3. 完了条件

- 検査で出た `based_on` のエラーの件数と直し方を個票の対応結果に書く。無かったときは 0 件と書く。
- `npx specdojo catalog validate --project prj-0001` に `based_on` のエラーが出ない。

## 4. 作業内容

| No  | 作業                                                                                                                                                                                    | 担当 | 状態 | メモ                                |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---- | ----------------------------------- |
| 1   | `npx specdojo catalog validate --project prj-0001` を流し、`based_on` のエラーを見る。エラーが無ければ、直すものは無い。                                                                | -    | done | -                                   |
| 2   | 範囲の外と出たものを根拠に残すときは、カタログのその項目の `depends_on` に、エラーが示す `local_id` を足す。足すと依存が循環するときは、`based_on` から外して本文やコメントで参照する。 | -    | done | エラーが 0 件のため、直すものは無い |
| 3   | 解決できないと出たものは ID を直す。自分自身を指すと出たものは `based_on` から外す。                                                                                                    | -    | done | エラーが 0 件のため、直すものは無い |

## 5. 対応結果

- `npx specdojo catalog validate --project prj-0001` を 0.23.0 で流した。`based_on` のエラーは 0 件で、終了コードも 0 だった。直すものは無い。
- 警告は 78 件ある。カタログの項目に当たる文書がまだ無いことを知らせるもので、範囲の外の `based_on` ではない。

## 6. 関連ドキュメント

- _TODO_: 根拠・影響先・追跡先を `[[doc-id]]` 形式で記載する。
