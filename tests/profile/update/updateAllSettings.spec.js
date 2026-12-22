import { test } from '../../_fixtures/fixtures';
import { EditProfileSettingsPage } from '../../../src/ui/pages/profile/EditProfileSettingsPage';
import { ViewUserProfilePage } from '../../../src/ui/pages/profile/ViewUserProfilePage';

let newSettings;

test.beforeEach(async ({ loggedInUserAndPage, factories }) => {
  newSettings = factories.userSettings.generateUserSettings();
});

test('Update all user settings for registered user', async ({
  loggedInUserAndPage,
}) => {
  const { page } = loggedInUserAndPage;

  const editProfileSettingsPage = new EditProfileSettingsPage(page);
  const viewUserProfilePage = new ViewUserProfilePage(page);

  await editProfileSettingsPage.open();
  await editProfileSettingsPage.fillProfilePictureUrlField(
    newSettings.profilPictureUrl,
  );
  await editProfileSettingsPage.fillUsernameField(newSettings.username);
  await editProfileSettingsPage.fillBioTextArea(newSettings.bio);
  await editProfileSettingsPage.fillEmailField(newSettings.email);
  await editProfileSettingsPage.clickUpdateSettingsButton();
  await editProfileSettingsPage.assertProfilePictureUrlHasValue(
    newSettings.profilPictureUrl,
  );
  await viewUserProfilePage.assertBioHasText(newSettings.bio);
  await viewUserProfilePage.assertUsernameIsCorrect(newSettings.username);
  await viewUserProfilePage.clickEditProfileSettingsLink();
  await editProfileSettingsPage.assertProfilePictureUrlHasValue(
    newSettings.profilPictureUrl,
  );
  await editProfileSettingsPage.assertBioHasValue(newSettings.bio);
  await editProfileSettingsPage.assertUsernameHasValue(newSettings.username);
  await editProfileSettingsPage.assertEmailHasValue(newSettings.email);
});
