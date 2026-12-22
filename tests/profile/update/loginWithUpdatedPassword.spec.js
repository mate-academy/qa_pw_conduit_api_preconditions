import { test } from '../../_fixtures/fixtures';
import { EditProfileSettingsPage } from '../../../src/ui/pages/profile/EditProfileSettingsPage';
import { ViewUserProfilePage } from '../../../src/ui/pages/profile/ViewUserProfilePage';
import { SignInPage } from '../../../src/ui/pages/auth/SignInPage';
import { InternalHomePage } from '../../../src/ui/pages/home/InternalHomePage';

let newPassword;

test.beforeEach(async ({ loggedInUserAndPage, factories }) => {
  newPassword = factories.user.generatePassword();
});

test('Login with new password after it was updated from settings', async ({
  loggedInUserAndPage,
}) => {
  const { page, registeredUser } = loggedInUserAndPage;

  const editProfileSettingsPage = new EditProfileSettingsPage(page);
  const viewUserProfilePage = new ViewUserProfilePage(page);
  const signInPage = new SignInPage(page);
  const internalHomePage = new InternalHomePage(page);

  await editProfileSettingsPage.open();
  await editProfileSettingsPage.fillNewPasswordField(newPassword);
  await editProfileSettingsPage.clickUpdateSettingsButton();
  await viewUserProfilePage.clickEditProfileSettingsLink();
  await editProfileSettingsPage.clickLogoutButton();
  await signInPage.open();
  await signInPage.fillEmailField(registeredUser.email);
  await signInPage.fillPasswordField(newPassword);
  await signInPage.clickSignInButton();
  await internalHomePage.yourFeed.assertTabLinkVisible();
});
