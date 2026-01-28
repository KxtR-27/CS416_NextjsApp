import { GetStaticProps, InferGetServerSidePropsType, NextPage } from "next";
import { fetchNames, user } from "./util/fetch-names";

const NamesSSG: NextPage = ({ names }: InferGetServerSidePropsType<typeof getStaticProps>) => {
    const output = names.map((item: user, index: number) => {
		return (
			<li key={`name-${index}`}>
				{item.id} : {item.name}
			</li>
		);
	});

	return <ul>{output}</ul>;
};

const getStaticProps: GetStaticProps = async _context => {
	const names = await fetchNames();

	return {
		props: {
			names,
		},
	};
};

export default NamesSSG;
export { getStaticProps };