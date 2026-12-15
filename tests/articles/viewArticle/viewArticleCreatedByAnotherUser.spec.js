import { expect } from '@playwright/test';
import { test } from '../../_fixtures/fixtures';
import { InternalViewArticlePage } from '../../../src/ui/pages/article/view/InternalViewArticlePage';
import { generateStorageStateForAuth } from '../../../src/common/helpers/generateStorageStateForAuth';

test.use({ usersNumber: 2 });

test('View an article created by another registered user', async ({
  browser,
  registeredUsers,
  articlesApi,
  articleWithoutTags,
}) => {
  const [author, viewer] = registeredUsers;

  const response = await articlesApi.createArticle(
    {
      title: articleWithoutTags.title,
      description: articleWithoutTags.description,
      body: articleWithoutTags.text,
      tagList: articleWithoutTags.tags,
    },
    author.token,
  );

  expect(response.ok()).toBe(true);

  const slug = await articlesApi.parseSlugFromResponse(response);
  const storageState = generateStorageStateForAuth(viewer);
  const context = await browser.newContext(storageState);

  try {
    const page = await context.newPage();
    const viewArticlePage = new InternalViewArticlePage(page, 2);

    await viewArticlePage.open(`https://conduit.mate.academy/article/${slug}`);

    await viewArticlePage.articleHeader.assertTitleIsVisible(
      articleWithoutTags.title,
    );
    await viewArticlePage.articleContent.assertArticleTextIsVisible(
      articleWithoutTags.text,
    );
    await viewArticlePage.articleHeader.assertAuthorNameIsVisible(
      author.username,
    );
  } finally {
    await context.close();
  }
});
