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

/**
 * Probe SDK onboarding: the docs overview, the packages on Cloudsmith, and the public source mirrors (MPL-2.0).
 * Every install command installs the newest release, so no version is written on this site.
 */
export const probe = {
	docsOverview: `${links.docs}/sentinel/sdk`,
	connectDocs: `${links.docs}/sentinel/connect-a-probe`,
	mirrors: 'https://github.com/orgs/emet-labs/repositories?q=sentinel-probe',
	proxy: 'https://pkg.emetlabs.ai',
} as const;

/** SHA-256 of the DER form of the Hex repository public key, published here so a reader can check the key out of band. */
export const hexKeyFingerprint = '996b507d15e90489eeaf23a268e0acdd73f9e3512cfeb07e0aeff120ca457b23';

/** One step of an SDK's setup: a short instruction and, usually, the commands for it. */
export interface ProbeStep {
	title: string;
	/** What to do, in a sentence or two. */
	body: string;
	/** The text to copy, verbatim. Absent for a step that only points at the guide. */
	code?: string;
	/** Names the code block for the copy button and for assistive technology. */
	codeLabel?: string;
	/** True when every line of `code` is a shell command (a "$ " prompt is shown). */
	shell?: boolean;
	/** One further fact the reader needs, shown under the code. */
	note?: string;
	/** True for the step that shows the Hex key fingerprint. */
	fingerprint?: boolean;
}

export type ProbeSdkSlug = 'typescript' | 'go' | 'python' | 'jvm' | 'dotnet' | 'elixir' | 'rust';

export interface ProbeSdk {
	/** Slug: the logo file name, the tab id and the docs page. */
	slug: ProbeSdkSlug;
	name: string;
	/** The package coordinate from the SDK's own manifest. */
	pkg: string;
	/** The runtime the SDK needs, from the docs. */
	runtime: string;
	/** Brand colour (simple-icons) for the selected logo. */
	brand: string;
	steps: ProbeStep[];
	/** The Cloudsmith repository page of the package. */
	packageUrl: string;
	/** The public source mirror. */
	repo: string;
}

const cloudsmith = (repo: string) => `https://app.cloudsmith.com/distribution/emetlabs/r/probe-sdk-${repo}`;
const mirror = (lang: string) => `https://github.com/emet-labs/sentinel-probe-${lang}`;

const firstEvent = (name: string): ProbeStep => ({
	title: 'Send your first Event',
	body: `The ${name} setup guide has a complete program that starts a Probe, sends one Event and shuts the Probe down.`,
});

/**
 * Sources: the Sentinel repository (deploy/pkg-proxy/README.md and docs/release/sdk-packages.md,
 * "Consumer commands") and docs.emetlabs.ai/sentinel/sdk. Each command is a form proven through
 * pkg.emetlabs.ai, and each one installs the newest release.
 */
export const probeSdks: ProbeSdk[] = [
	{
		slug: 'typescript',
		name: 'TypeScript',
		pkg: '@emetlabs/probe-sdk',
		runtime: 'Node.js 24.12 or later',
		brand: '#3178C6',
		steps: [
			{
				title: 'Point the scope at the registry',
				body: 'Add the Emet Labs registry for the @emetlabs scope to the .npmrc of your project. No account is needed.',
				code: "echo '@emetlabs:registry=https://pkg.emetlabs.ai/npm/' >> .npmrc",
				codeLabel: 'TypeScript registry command',
				shell: true,
			},
			{
				title: 'Install the package',
				body: 'npm installs the newest release.',
				code: 'npm install @emetlabs/probe-sdk',
				codeLabel: 'TypeScript install command',
				shell: true,
			},
			{
				title: 'Send your first Event',
				body: 'Start a Probe, send one Event and shut the Probe down. Replace the address with the one of your Sentinel, and the handle with a source handle from your source registry.',
				code: [
					'import { createSentinelProbe } from "@emetlabs/probe-sdk";',
					'',
					'const probe = await createSentinelProbe({',
					'  sentinelBaseUrl: "http://127.0.0.1:8080",',
					'  sourceHandle: "shop-payment",',
					'  schemaVersion: "shop-v1",',
					'  receiver: true,',
					'});',
					'',
					'const requested = probe.startEvent("payment.charge.requested");',
					'requested.span.end();',
					'',
					'await probe.shutdown();',
				].join('\n'),
				codeLabel: 'TypeScript first Event program',
			},
		],
		packageUrl: cloudsmith('typescript'),
		repo: mirror('ts'),
	},
	{
		slug: 'go',
		name: 'Go',
		pkg: 'github.com/emet-labs/sentinel-probe-go',
		runtime: 'Go 1.25 or later',
		brand: '#00ADD8',
		steps: [
			{
				title: 'Use the Emet Labs proxy',
				body: 'Set GOPROXY to the Emet Labs proxy, then to the public Go proxy for the dependencies.',
				code: [
					'export GOPROXY=https://pkg.emetlabs.ai/go/,https://proxy.golang.org',
					'export GONOSUMDB=github.com/emet-labs/sentinel-probe-go',
				].join('\n'),
				codeLabel: 'Go proxy settings',
				shell: true,
				note: 'The SDK module is not in the public checksum database, so GONOSUMDB skips that one check.',
			},
			{
				title: 'Get the module',
				body: 'The @latest suffix selects the newest release.',
				code: 'go get github.com/emet-labs/sentinel-probe-go@latest',
				codeLabel: 'Go install command',
				shell: true,
			},
			firstEvent('Go'),
		],
		packageUrl: cloudsmith('go'),
		repo: mirror('go'),
	},
	{
		slug: 'python',
		name: 'Python',
		pkg: 'sentinel-probe-sdk',
		runtime: 'Python 3.9 or later',
		brand: '#3776AB',
		steps: [
			{
				title: 'Install the SDK',
				body: 'The Emet Labs index replaces PyPI for this one command, so the SDK installs alone. pip takes the newest release.',
				code: 'pip install --no-deps --index-url https://pkg.emetlabs.ai/python/simple/ sentinel-probe-sdk',
				codeLabel: 'Python install command',
				shell: true,
			},
			{
				title: 'Install its dependencies from PyPI',
				body: 'List the requirements of the SDK, then install them from the public index.',
				code: [
					`python -c "from importlib.metadata import requires; print('\\n'.join(r for r in requires('sentinel-probe-sdk') if 'extra ==' not in r))" > requirements.txt`,
					'pip install -r requirements.txt',
				].join('\n'),
				codeLabel: 'Python dependency commands',
				shell: true,
			},
			firstEvent('Python'),
		],
		packageUrl: cloudsmith('python'),
		repo: mirror('python'),
	},
	{
		slug: 'jvm',
		name: 'JVM (Kotlin)',
		pkg: 'ai.emetlabs.sentinel:sentinel-probe-sdk-jvm',
		runtime: 'JDK 21 or later',
		brand: '#7F52FF',
		steps: [
			{
				title: 'Add the repository',
				body: 'In your Gradle build, add the Emet Labs repository to repositories, next to mavenCentral().',
				code: 'maven { url = uri("https://pkg.emetlabs.ai/maven/") }',
				codeLabel: 'JVM Gradle repository',
			},
			{
				title: 'Add the dependency',
				body: 'Add the line to dependencies. Gradle resolves latest.release to the newest release.',
				code: 'implementation("ai.emetlabs.sentinel:sentinel-probe-sdk-jvm:latest.release")',
				codeLabel: 'JVM Gradle dependency',
			},
			firstEvent('JVM'),
		],
		packageUrl: cloudsmith('jvm'),
		repo: mirror('jvm'),
	},
	{
		slug: 'dotnet',
		name: '.NET',
		pkg: 'Sentinel.Probe.Sdk',
		runtime: '.NET 10',
		brand: '#512BD4',
		steps: [
			{
				title: 'Add the NuGet source',
				body: 'Add the Emet Labs source to your NuGet configuration.',
				code: 'dotnet nuget add source https://pkg.emetlabs.ai/nuget/v3/index.json --name emetlabs',
				codeLabel: '.NET source command',
				shell: true,
			},
			{
				title: 'Add the package',
				body: 'Without a version, dotnet adds the newest release.',
				code: 'dotnet add package Sentinel.Probe.Sdk',
				codeLabel: '.NET install command',
				shell: true,
			},
			firstEvent('.NET'),
		],
		packageUrl: cloudsmith('dotnet'),
		repo: mirror('dotnet'),
	},
	{
		slug: 'elixir',
		name: 'Elixir',
		pkg: ':sentinel_probe_sdk',
		runtime: 'Elixir 1.16 or later, Erlang/OTP 28',
		brand: '#8847B9',
		steps: [
			{
				title: 'Fetch the key and check it',
				body: 'Hex checks signed registry data against the public key of the repository. Fetch the key, then compare its SHA-256 digest with the fingerprint below.',
				code: [
					'curl -fsS https://pkg.emetlabs.ai/hex/public_key -o public_key.pem',
					'openssl pkey -pubin -in public_key.pem -outform DER | openssl dgst -sha256',
				].join('\n'),
				codeLabel: 'Elixir key commands',
				shell: true,
				fingerprint: true,
				note: 'The proxy delivers the key, so compare the digest with this page, not with a value from the same server. If it differs, stop.',
			},
			{
				title: 'Add the repository and the dependency',
				body: 'The repository name must be exactly probe-sdk-elixir. Then add the dependency to deps in mix.exs. The requirement accepts the newest release.',
				code: [
					'mix hex.repo add probe-sdk-elixir https://pkg.emetlabs.ai/hex --public-key public_key.pem',
					'',
					'{:sentinel_probe_sdk, ">= 0.2.0", repo: "probe-sdk-elixir"}',
				].join('\n'),
				codeLabel: 'Elixir repository command and dependency',
			},
			firstEvent('Elixir'),
		],
		packageUrl: cloudsmith('elixir'),
		repo: mirror('elixir'),
	},
	{
		slug: 'rust',
		name: 'Rust',
		pkg: 'sentinel-probe-sdk',
		runtime: 'Rust 1.96 or later',
		brand: '#000000',
		steps: [
			{
				title: 'Register the registry',
				body: 'Add the Emet Labs registry to .cargo/config.toml.',
				code: ['[registries.emetlabs-probe-sdk-rust]', 'index = "sparse+https://pkg.emetlabs.ai/cargo/"'].join('\n'),
				codeLabel: 'Rust Cargo configuration',
			},
			{
				title: 'Add the crate',
				body: 'cargo add takes the newest release.',
				code: 'cargo add sentinel-probe-sdk --registry emetlabs-probe-sdk-rust',
				codeLabel: 'Rust install command',
				shell: true,
			},
			firstEvent('Rust'),
		],
		packageUrl: cloudsmith('rust'),
		repo: mirror('rust'),
	},
];
