import { test, expect } from "../../fixtures/test.fixture";

import Manage from "../../pages/manage/ManageCourses";
import { manageCourseData } from "../../data/manage.data";
test.describe("Manage", () => {
  for (const testData of manageCourseData) {
    const tag =
      testData.isSmoke === true ? ["@smoke", "@regression"] : "@regression";

    test(testData.testCase, { tag }, async ({ page, homePage, loggedIn }) => {
      const managePage = new Manage(page);

      // Điều hướng
      await homePage.hoverManage();
      await homePage.clickManageCourse();
      await expect(managePage.title).toBeVisible();

      // Mở Modal
      await managePage.clickAddNewCourse();
      await managePage.expectModalAddCourse();
      // truyền data vào form
      await managePage.fillCourseFrom(
        testData.data.thumbnail,
        testData.data.courseName,
        testData.data.description,
        testData.data.instructor,
        testData.data.price,
        testData.data.startsFrom,
        testData.data.endsOn,
        testData.data.permanent,
        testData.data.category,
      );
      // button submit
      await managePage.clickSave();
      if (testData.expectedSaveSuccess === true) {
        await managePage.expectModalClosed();
      } else {
        await managePage.expectErrorMessageVisible();
      }
    });
  }
});
