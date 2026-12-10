import NavTitle from "./title";
import NavIntro from "./intro";
import NavSchedule from "./schedule";
import NavContactDetails from "./contactDetails";
import NavContent from "./content";
import NavStoreLink from "./storeLink";
import NavNote from "./note";
import styles from "./navPage.module.css";
import PlantDivider from "../plantDivider";

/**
 * Renders one top-level section page from `_nav/` by composing a component per
 * CMS field. Each field owns its own markup and decides whether it renders, so
 * this file is only the running order.
 *
 * Block order is fixed here rather than authorable. The client controls the
 * words; the shape of a section page is a design decision, and a CMS that lets
 * copy land anywhere on the page is one where the site slowly stops matching
 * itself.
 *
 * This is the successor to `ProgramSection`; the field components inherited its
 * class names so migrating these eight pages to Markdown was not also a design
 * change. The screenshot baselines are the check on that.
 *
 * @param {Object} props
 * @param {import("../../util/navPages.mjs").NavPage} props.page
 * @param {string} props.html Body Markdown, already rendered
 */
export default function NavPage({ page, html }) {
  const { title, intro, schedule, storeLink, contactDetails, note } = page;
  // The first vine separates the opening (intro, schedule) from what follows.
  // With nothing on one side of it, it only stacks against the title or the
  // closing leafy vine — as it did on Contact, which has neither intro nor
  // schedule — so it renders only when it divides two things.
  const hasOpening = Boolean(intro) || schedule.length > 0;
  const hasFollowing = Boolean(html || note || storeLink || contactDetails);
  return (
		<article className={styles.navPage}>
			<NavTitle title={title} />
			<NavIntro intro={intro} />
			<NavSchedule schedule={schedule} />
			{hasOpening && hasFollowing ? <PlantDivider className={styles.divider} /> : ""}
			<NavContent html={html} />
			<NavNote note={note} />
			{html && storeLink ? <PlantDivider className={styles.divider} /> : ""}
			<NavStoreLink show={storeLink} />
			<NavContactDetails show={contactDetails} />
			<PlantDivider leaves className={styles.divider} />
		</article>
	);
}
