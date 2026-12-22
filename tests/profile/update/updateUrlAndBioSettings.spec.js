import { test } from '../../_fixtures/fixtures';
import { EditProfileSettingsPage } from '../../../src/ui/pages/profile/EditProfileSettingsPage';
import { ViewUserProfilePage } from '../../../src/ui/pages/profile/ViewUserProfilePage';

let newSettings;

test.beforeEach(async ({ loggedInUserAndPage, factories }) => {
  const { registeredUser } = loggedInUserAndPage;

  newSettings = factories.userSettings.generateUserSettings({
    user: registeredUser,
  });
});

test('Update URL and Bio settings for registered user', async ({
  loggedInUserAndPage,
}) => {
  const { page } = loggedInUserAndPage;

  const editProfileSettingsPage = new EditProfileSettingsPage(page);
  const viewUserProfilePage = new ViewUserProfilePage(page);

  await editProfileSettingsPage.open();
  await editProfileSettingsPage.fillProfilePictureUrlField(
    newSettings.profilPictureUrl,
  );
  await editProfileSettingsPage.fillBioTextArea(newSettings.bio);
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
});
