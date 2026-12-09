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
	{ href: '/writing/', label: 'Writing' },
	{ href: '/trace-grab/', label: 'Share traces' },
	{ href: '/about/', label: 'About' },
	{ href: links.docs, label: 'Docs', external: true },
];

/** Footer links in two groups: the site's own pages, then external and legal links. */
export const footerNav: NavItem[][] = [
	[
		{ href: '/sentinel/', label: 'Sentinel' },
		{ href: '/research/', label: 'Research' },
		{ href: '/writing/', label: 'Writing' },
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

/** Probe SDK onboarding: the docs overview, the packages on Cloudsmith, and the public source mirrors (MPL-2.0). */
export const probe = {
	docsOverview: `${links.docs}/sentinel/sdk`,
	connectDocs: `${links.docs}/sentinel/connect-a-probe`,
	mirrors: 'https://github.com/orgs/emet-labs/repositories?q=sentinel-probe',
	proxy: 'https://pkg.emetlabs.ai',
	version: '0.2.1',
} as const;

/** SHA-256 of the DER form of the Hex repository public key, published here so a reader can check the key out of band. */
export const hexKeyFingerprint = '996b507d15e90489eeaf23a268e0acdd73f9e3512cfeb07e0aeff120ca457b23';

export interface ProbeSdk {
	/** Slug: the icon file name and the docs page. */
	slug: 'typescript' | 'go' | 'python' | 'jvm' | 'dotnet' | 'elixir' | 'rust';
	name: string;
	/** The package coordinate from the SDK's own manifest. */
	pkg: string;
	/** The runtime the SDK needs, from the docs. */
	runtime: string;
	/** The commands that install the package from Cloudsmith through pkg.emetlabs.ai. */
	install: string;
	/** What the install block is, for the copy button's name. */
	installLabel: string;
	/** True when every line of `install` is a shell command (a "$ " prompt is shown). */
	shell: boolean;
	/** Plain statement of where the package comes from. */
	registry: string;
	/** One further fact the reader needs to make the install work. */
	note?: string;
	/** The Cloudsmith repository page of the package. */
	packageUrl: string;
	/** The public source mirror. */
	repo: string;
	/** The v0.2.1 release of the mirror. */
	release: string;
}

const cloudsmith = (repo: string) => `https://app.cloudsmith.com/distribution/emetlabs/r/probe-sdk-${repo}`;
const mirror = (lang: string) => `https://github.com/emet-labs/sentinel-probe-${lang}`;

/**
 * Sources: the Sentinel repository (deploy/pkg-proxy/README.md and docs/release/sdk-packages.md,
 * "Consumer commands") and docs.emetlabs.ai/sentinel/sdk, version 0.2.1. Each command is the form
 * proven by the anonymous clean-consumer install through pkg.emetlabs.ai.
 */
export const probeSdks: ProbeSdk[] = [
	{
		slug: 'typescript',
		name: 'TypeScript',
		pkg: '@sentinel/probe-sdk',
		runtime: 'Node.js 24.12 or later',
		install: [
			"echo '@sentinel:registry=https://pkg.emetlabs.ai/npm/' >> .npmrc",
			'npm install @sentinel/probe-sdk@0.2.1',
		].join('\n'),
		installLabel: 'TypeScript install commands',
		shell: true,
		registry: 'An npm package from the Emet Labs registry, scoped to @sentinel. No account needed.',
		packageUrl: cloudsmith('typescript'),
		repo: mirror('ts'),
		release: `${mirror('ts')}/releases/tag/v0.2.1`,
	},
	{
		slug: 'go',
		name: 'Go',
		pkg: 'github.com/emet-labs/sentinel-probe-go',
		runtime: 'Go 1.25 or later',
		install: [
			'export GOPROXY=https://pkg.emetlabs.ai/go/,https://proxy.golang.org',
			'export GONOSUMDB=github.com/emet-labs/sentinel-probe-go',
			'go get github.com/emet-labs/sentinel-probe-go@v0.2.1',
		].join('\n'),
		installLabel: 'Go install commands',
		shell: true,
		registry: 'A Go module from the Emet Labs proxy. No account needed.',
		note: 'The SDK module is not in the public checksum database, so GONOSUMDB skips that one check. You can also run go get against the mirror directly.',
		packageUrl: cloudsmith('go'),
		repo: mirror('go'),
		release: `${mirror('go')}/releases/tag/v0.2.1`,
	},
	{
		slug: 'python',
		name: 'Python',
		pkg: 'sentinel-probe-sdk',
		runtime: 'Python 3.9 or later',
		install: 'pip install --no-deps --index-url https://pkg.emetlabs.ai/python/simple/ "sentinel-probe-sdk==0.2.1"',
		installLabel: 'Python install command',
		shell: true,
		registry: 'A Python package from the Emet Labs index. No account needed.',
		note: 'The index replaces PyPI for this command, so the SDK installs alone. Install its dependencies from PyPI next; the setup guide has the command.',
		packageUrl: cloudsmith('python'),
		repo: mirror('python'),
		release: `${mirror('python')}/releases/tag/v0.2.1`,
	},
	{
		slug: 'jvm',
		name: 'JVM (Kotlin)',
		pkg: 'dev.emet.sentinel:sentinel-probe-sdk-jvm',
		runtime: 'JDK 21 or later',
		install: [
			'maven { url = uri("https://pkg.emetlabs.ai/maven/") }',
			'implementation("dev.emet.sentinel:sentinel-probe-sdk-jvm:0.2.1")',
		].join('\n'),
		installLabel: 'JVM Gradle configuration',
		shell: false,
		registry: 'A Maven artifact from the Emet Labs repository. No account needed.',
		note: 'Add the maven line to repositories, next to mavenCentral(). Add the implementation line to dependencies.',
		packageUrl: cloudsmith('jvm'),
		repo: mirror('jvm'),
		release: `${mirror('jvm')}/releases/tag/v0.2.1`,
	},
	{
		slug: 'dotnet',
		name: '.NET',
		pkg: 'Sentinel.Probe.Sdk',
		runtime: '.NET 10',
		install: [
			'dotnet nuget add source https://pkg.emetlabs.ai/nuget/v3/index.json --name emetlabs',
			'dotnet add package Sentinel.Probe.Sdk --version 0.2.1',
		].join('\n'),
		installLabel: '.NET install commands',
		shell: true,
		registry: 'A NuGet package from the Emet Labs source. No account needed.',
		packageUrl: cloudsmith('dotnet'),
		repo: mirror('dotnet'),
		release: `${mirror('dotnet')}/releases/tag/v0.2.1`,
	},
	{
		slug: 'elixir',
		name: 'Elixir',
		pkg: ':sentinel_probe_sdk',
		runtime: 'Elixir 1.16 or later, Erlang/OTP 28',
		install: [
			'curl -fsS https://pkg.emetlabs.ai/hex/public_key -o public_key.pem',
			'openssl pkey -pubin -in public_key.pem -outform DER | openssl dgst -sha256',
			'mix hex.repo add probe-sdk-elixir https://pkg.emetlabs.ai/hex --public-key public_key.pem',
		].join('\n'),
		installLabel: 'Elixir Hex repository commands',
		shell: true,
		registry: 'A Hex package from the Emet Labs repository. No account needed.',
		note: 'Before you run the last command, check that the SHA-256 digest equals the fingerprint below. The proxy delivers the key, so the check must use this page. Then add {:sentinel_probe_sdk, "== 0.2.1", repo: "probe-sdk-elixir"} to deps in mix.exs. The repository name must be exactly probe-sdk-elixir.',
		packageUrl: cloudsmith('elixir'),
		repo: mirror('elixir'),
		release: `${mirror('elixir')}/releases/tag/v0.2.1`,
	},
	{
		slug: 'rust',
		name: 'Rust',
		pkg: 'sentinel-probe-sdk',
		runtime: 'Rust 1.96 or later',
		install: [
			'[registries.emetlabs-probe-sdk-rust]',
			'index = "sparse+https://pkg.emetlabs.ai/cargo/"',
			'',
			'sentinel-probe-sdk = { version = "=0.2.1", registry = "emetlabs-probe-sdk-rust" }',
		].join('\n'),
		installLabel: 'Rust Cargo configuration',
		shell: false,
		registry: 'A crate from the Emet Labs registry. No account needed.',
		note: 'Put the first two lines in .cargo/config.toml. Put the last line under [dependencies] in Cargo.toml.',
		packageUrl: cloudsmith('rust'),
		repo: mirror('rust'),
		release: `${mirror('rust')}/releases/tag/v0.2.1`,
	},
];
