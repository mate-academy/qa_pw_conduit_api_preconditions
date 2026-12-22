import { test } from '../../_fixtures/fixtures';
import { InternalViewArticlePage } from '../../../src/ui/pages/article/view/InternalViewArticlePage';
import { generateStorageStateForAuth } from '../../../src/common/helpers/generateStorageStateForAuth';

test.use({ usersNumber: 2 });

test.beforeEach(
  async ({ articlesApi, registeredUsers, articleWithoutTags }) => {
    const response = await articlesApi.createArticle(
      {
        title: articleWithoutTags.title,
        description: articleWithoutTags.description,
        body: articleWithoutTags.text,
        tagList: [],
      },
      registeredUsers[0].token,
    );

    await articlesApi.assertSuccessResponseCode(response);

    const slug = await articlesApi.parseSlugFromResponse(response);
    articleWithoutTags.url = `/article/${slug}`;
  },
);

test('View an article created by another registered user', async ({
  articleWithoutTags,
  browser,
  registeredUsers,
}) => {
  const storageState = generateStorageStateForAuth(registeredUsers[1]);
  const context = await browser.newContext(storageState);
  const page = await context.newPage();

  const viewArticlePage = new InternalViewArticlePage(page, 2);

  await viewArticlePage.open(articleWithoutTags.url);
  await viewArticlePage.articleHeader.assertTitleIsVisible(
    articleWithoutTags.title,
  );
  await viewArticlePage.articleContent.assertArticleTextIsVisible(
    articleWithoutTags.text,
  );
  await viewArticlePage.articleHeader.assertAuthorNameIsVisible(
    registeredUsers[0].username,
  );
});
