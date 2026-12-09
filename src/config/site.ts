/**
 * Single source of truth for site metadata, navigation, and external links.
 * Change a value here rather than in individual components.
 */

export const site = {
	name: 'Emet Labs',
	url: 'https://emetlabs.ai',
	description:
		'Emet Labs builds runtime verification infrastructure for services, applications and AI agents: formal rules for the protocols between them, checked against what happened, with the evidence behind every verdict.',
	email: 'founders@emetlabs.ai',
} as const;

export const links = {
	email: `mailto:${site.email}`,
	docs: 'https://docs.emetlabs.ai',
	github: 'https://github.com/emet-labs',
	linkedin: 'https://www.linkedin.com/company/emetlabsai/',
	traceGrabRepo: 'https://github.com/emet-labs/trace-grab',
	traceGrabNpm: 'https://www.npmjs.com/package/@emetlabs/trace-grab',
	traceGrabDocs: 'https://docs.emetlabs.ai/trace-grab',
	traceGrabThreatModel: 'https://docs.emetlabs.ai/trace-grab/threat-model',
	traceGrabTransfer: 'https://docs.emetlabs.ai/trace-grab/transfer',
} as const;

export interface NavItem {
	href: string;
	label: string;
	external?: boolean;
}

export const primaryNav: NavItem[] = [
	{ href: '/sentinel/', label: 'Sentinel' },
	{ href: '/research/', label: 'Research' },
	{ href: '/trace-grab/', label: 'Share traces' },
	{ href: '/about/', label: 'About' },
	{ href: links.docs, label: 'Docs', external: true },
];

/** Footer links in two groups: the site's own pages, then external and legal links. */
export const footerNav: NavItem[][] = [
	[
		{ href: '/sentinel/', label: 'Sentinel' },
		{ href: '/research/', label: 'Research' },
		{ href: '/trace-grab/', label: 'Share traces' },
		{ href: '/about/', label: 'About' },
		{ href: '/careers/', label: 'Careers' },
	],
	[
		{ href: links.docs, label: 'Docs', external: true },
		{ href: links.github, label: 'GitHub', external: true },
		{ href: links.linkedin, label: 'LinkedIn', external: true },
		{ href: '/privacy/', label: 'Privacy' },
		{ href: '/legal/', label: 'Legal' },
	],
];

/** Probe SDK onboarding: the docs overview and the public source mirrors (MPL-2.0). */
export const probe = {
	docsOverview: `${links.docs}/sentinel/sdk`,
	connectDocs: `${links.docs}/sentinel/connect-a-probe`,
	mirrors: 'https://github.com/orgs/emet-labs/repositories?q=sentinel-probe',
	version: '0.2.0',
} as const;

export interface ProbeSdk {
	/** Slug: the icon file name and the docs page. */
	slug: 'typescript' | 'go' | 'python' | 'jvm' | 'dotnet' | 'elixir' | 'rust';
	name: string;
	/** The package coordinate from the SDK's own manifest. */
	pkg: string;
	/** The runtime the SDK needs, from the docs. */
	runtime: string;
	/** The one real way to get the SDK today. Every SDK is built from its public mirror. */
	install: string;
	/** What the install block is, for the copy button's name. */
	installLabel: string;
	/** Plain statement of the package-registry status. */
	registry: string;
	/** One further fact the reader needs to make the install work. */
	note?: string;
	repo: string;
}

/**
 * Sources: sdk manifests and docs.emetlabs.ai/sentinel/sdk (version 0.2.0). No SDK is on
 * a public package registry yet; each is installed from its public MPL-2.0 source mirror.
 * The TypeScript mirror has no release tag yet, so it is cloned from its default branch.
 */
export const probeSdks: ProbeSdk[] = [
	{
		slug: 'typescript',
		name: 'TypeScript',
		pkg: '@sentinel/probe-sdk',
		runtime: 'Node.js 24.12 or later',
		install: [
			'git clone https://github.com/emet-labs/sentinel-probe-ts.git',
			'cd sentinel-probe-ts',
			'bun install',
			'bun run build',
		].join('\n'),
		installLabel: 'TypeScript install commands',
		registry: 'Not on npm. Build from the public mirror (default branch; no release tag yet).',
		note: 'Then add the built package to your project.',
		repo: 'https://github.com/emet-labs/sentinel-probe-ts',
	},
	{
		slug: 'go',
		name: 'Go',
		pkg: 'github.com/emet-labs/sentinel-probe-go',
		runtime: 'Go 1.25 or later',
		install: 'go get github.com/emet-labs/sentinel-probe-go@v0.2.0',
		installLabel: 'Go install command',
		registry: 'A Go module, fetched from the public mirror at tag v0.2.0.',
		repo: 'https://github.com/emet-labs/sentinel-probe-go',
	},
	{
		slug: 'python',
		name: 'Python',
		pkg: 'sentinel-probe-sdk',
		runtime: 'Python 3.9 or later',
		install: [
			'git clone --branch v0.2.0 https://github.com/emet-labs/sentinel-probe-python.git',
			'cd sentinel-probe-python',
			'python3 -m venv .venv',
			'.venv/bin/python -m pip install --editable .',
		].join('\n'),
		installLabel: 'Python install commands',
		registry: 'Not on PyPI. Install from the public mirror at tag v0.2.0.',
		note: 'Run your app with PYTHONPATH=gen so the generated modules import.',
		repo: 'https://github.com/emet-labs/sentinel-probe-python',
	},
	{
		slug: 'jvm',
		name: 'JVM (Kotlin)',
		pkg: 'dev.emet.sentinel:sentinel-probe-sdk-jvm',
		runtime: 'JDK 21 or later',
		install: [
			'git clone --branch v0.2.0 https://github.com/emet-labs/sentinel-probe-jvm.git',
			'cd sentinel-probe-jvm',
			'./gradlew build',
		].join('\n'),
		installLabel: 'JVM build commands',
		registry: 'Not on Maven Central. Build from the public mirror at tag v0.2.0.',
		note: 'Publish the build to a local Maven directory, then depend on version 0.2.0 from there.',
		repo: 'https://github.com/emet-labs/sentinel-probe-jvm',
	},
	{
		slug: 'dotnet',
		name: '.NET',
		pkg: 'Sentinel.Probe.Sdk',
		runtime: '.NET 10',
		install: [
			'git clone --branch v0.2.0 https://github.com/emet-labs/sentinel-probe-dotnet.git',
			'cd sentinel-probe-dotnet',
			'dotnet restore --locked-mode Sentinel.Probe.Sdk.sln',
			'dotnet build --no-restore Sentinel.Probe.Sdk.sln',
		].join('\n'),
		installLabel: '.NET build commands',
		registry: 'Not on NuGet. Build from the public mirror at tag v0.2.0.',
		note: 'Then reference the built project or assembly from your application.',
		repo: 'https://github.com/emet-labs/sentinel-probe-dotnet',
	},
	{
		slug: 'elixir',
		name: 'Elixir',
		pkg: ':sentinel_probe_sdk',
		runtime: 'Elixir 1.16 or later, Erlang/OTP 28',
		install: [
			'{:sentinel_probe_sdk,',
			' git: "https://github.com/emet-labs/sentinel-probe-elixir.git",',
			' tag: "v0.2.0"}',
		].join('\n'),
		installLabel: 'Elixir dependency for mix.exs',
		registry: 'Not on Hex. Add the public mirror as a Git dependency in mix.exs.',
		repo: 'https://github.com/emet-labs/sentinel-probe-elixir',
	},
	{
		slug: 'rust',
		name: 'Rust',
		pkg: 'sentinel-probe-sdk',
		runtime: 'Rust 1.96 or later',
		install:
			'cargo add sentinel-probe-sdk --git https://github.com/emet-labs/sentinel-probe-rust --tag v0.2.0',
		installLabel: 'Rust install command',
		registry: 'Not on crates.io. Add the crate from the public mirror at tag v0.2.0.',
		repo: 'https://github.com/emet-labs/sentinel-probe-rust',
	},
];
