import { expect } from '@playwright/test';
import { test } from '../../_fixtures/fixtures';
import { ExternalViewArticlePage } from '../../../src/ui/pages/article/view/ExternalViewArticlePage';

test('View an article as not registered user', async ({
  page,
  registeredUser,
  articlesApi,
  articleWithoutTags,
}) => {
  const response = await articlesApi.createArticle(
    {
      title: articleWithoutTags.title,
      description: articleWithoutTags.description,
      body: articleWithoutTags.text,
      tagList: articleWithoutTags.tags,
    },
    registeredUser.token,
  );

  expect(response.ok()).toBe(true);

  const slug = await articlesApi.parseSlugFromResponse(response);
  const viewArticlePage = new ExternalViewArticlePage(page);

  await viewArticlePage.open(`https://conduit.mate.academy/article/${slug}`);

  await viewArticlePage.articleHeader.assertTitleIsVisible(
    articleWithoutTags.title,
  );
  await viewArticlePage.articleContent.assertArticleTextIsVisible(
    articleWithoutTags.text,
  );
  await viewArticlePage.articleHeader.assertAuthorNameIsVisible(
    registeredUser.username,
  );
});
