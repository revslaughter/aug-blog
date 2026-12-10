import styles from "./schedule.module.css";

/**
 * The small table of days and seasons near the top, from the CMS `schedule`
 * list. Each row is a label/value pair rendered as a definition term and
 * detail.
 *
 * Renders nothing when there are no rows.
 *
 * @param {{schedule: {label: string, value: string}[]}} props
 */
export default function NavSchedule({ schedule }) {
  if (schedule.length === 0) return null;
  return (
		<dl className={styles.schedule}>
			{/* Each term/detail pair is wrapped in a <div> (valid inside <dl>),
          so the stylesheet can rule a line between rows. The <dl> stacks
          the rows; it is not a grid. */}
			{schedule.map(({ label, value }) => (
				<div key={label}>
					<dt>{label}</dt>
					<dd>{value}</dd>
				</div>
			))}
		</dl>
	);
}
