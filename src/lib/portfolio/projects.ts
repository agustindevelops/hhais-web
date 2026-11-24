import "server-only";

import { prisma } from "@/lib/prisma";

type PortfolioAction = {
  id: string;
  label: string;
  href: string;
  target?: "_self" | "_blank";
  rel?: string;
  ariaLabel?: string;
  variant?: "primary" | "secondary" | "text";
};

type PortfolioMedia = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
};

type PortfolioFeature = {
  id: string;
  text: string;
  detailHref?: string;
};

type PortfolioUnit = {
  id: string;
  title: string;
  subtitle?: string;
  description?: string;
  iconKey?: string;
  badge?: string;
  features?: PortfolioFeature[];
  tags?: string[];
  media?: PortfolioMedia;
  actions?: PortfolioAction[];
  showAllFeatures?: boolean;
};

export type PortfolioProjectCard = {
  id: string;
  title: string;
  eyebrow?: string;
  description?: string;
  supportingText?: string;
  media?: PortfolioMedia;
  units: PortfolioUnit[];
  actions?: PortfolioAction[];
};

function readText(value: unknown) {
  return typeof value === "string" && value.trim() !== "" ? value : undefined;
}

function readMedia(value: unknown): PortfolioMedia | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return undefined;
  }
  const media = value as Record<string, unknown>;
  if (typeof media.src !== "string" || typeof media.alt !== "string") {
    return undefined;
  }
  const result: PortfolioMedia = { src: media.src, alt: media.alt };
  if (typeof media.width === "number") result.width = media.width;
  if (typeof media.height === "number") result.height = media.height;
  return result;
}

function readActions(value: unknown): PortfolioAction[] {
  if (!Array.isArray(value)) return [];
  const actions: PortfolioAction[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const action = item as Record<string, unknown>;
    if (
      typeof action.id !== "string" ||
      typeof action.label !== "string" ||
      typeof action.href !== "string"
    ) {
      continue;
    }
    const result: PortfolioAction = {
      id: action.id,
      label: action.label,
      href: action.href,
    };
    if (action.target === "_self" || action.target === "_blank") {
      result.target = action.target;
    }
    if (typeof action.rel === "string") result.rel = action.rel;
    if (typeof action.ariaLabel === "string") result.ariaLabel = action.ariaLabel;
    if (
      action.variant === "primary" ||
      action.variant === "secondary" ||
      action.variant === "text"
    ) {
      result.variant = action.variant;
    }
    actions.push(result);
  }
  return actions;
}

const projectInclude = {
  presentations: {
    orderBy: { sortOrder: "asc" as const },
    include: {
      features: {
        orderBy: { sortOrder: "asc" as const },
        include: { feature: true },
      },
    },
  },
} as const;

type LoadedProject = {
  slug: string | null;
  name: string;
  descriptionMarkdown: string;
  eyebrow: string | null;
  supportingText: string | null;
  media: unknown;
  actions: unknown;
  presentations: Array<{
    slug: string;
    title: string;
    subtitle: string | null;
    description: string;
    iconKey: string | null;
    badge: string | null;
    tags: string[];
    media: unknown;
    actions: unknown;
    showAllFeatures: boolean;
    features: Array<{
      detailHref: string | null;
      feature: { slug: string | null; id: string; name: string };
    }>;
  }>;
};

export function serializePortfolioProject(project: LoadedProject): PortfolioProjectCard | null {
  if (!project.slug) return null;

  const card: PortfolioProjectCard = {
    id: project.slug,
    title: project.name,
    units: project.presentations.map((presentation) => {
      const unit: PortfolioUnit = {
        id: presentation.slug,
        title: presentation.title,
      };
      const subtitle = readText(presentation.subtitle);
      const description = readText(presentation.description);
      const iconKey = readText(presentation.iconKey);
      const badge = readText(presentation.badge);
      const media = readMedia(presentation.media);
      const actions = readActions(presentation.actions);
      const features = presentation.features.flatMap((link) => {
        const id = link.feature.slug ?? link.feature.id;
        const text = readText(link.feature.name);
        if (!text) return [];
        const feature: PortfolioFeature = { id, text };
        const detailHref = readText(link.detailHref);
        if (detailHref) feature.detailHref = detailHref;
        return [feature];
      });

      if (subtitle) unit.subtitle = subtitle;
      if (description) unit.description = description;
      if (iconKey) unit.iconKey = iconKey;
      if (badge) unit.badge = badge;
      if (features.length > 0) unit.features = features;
      if (presentation.tags.length > 0) unit.tags = presentation.tags;
      if (media) unit.media = media;
      if (actions.length > 0) unit.actions = actions;
      if (presentation.showAllFeatures) unit.showAllFeatures = true;
      return unit;
    }),
  };

  const eyebrow = readText(project.eyebrow);
  const description = readText(project.descriptionMarkdown);
  const supportingText = readText(project.supportingText);
  const media = readMedia(project.media);
  const actions = readActions(project.actions);
  if (eyebrow) card.eyebrow = eyebrow;
  if (description) card.description = description;
  if (supportingText) card.supportingText = supportingText;
  if (media) card.media = media;
  if (actions.length > 0) card.actions = actions;
  return card;
}

export async function listPortfolioProjects(username: string) {
  const user = await prisma.user.findUnique({
    where: { username },
    select: { id: true },
  });
  if (!user) return null;

  const projects = await prisma.project.findMany({
    where: { contributors: { some: { userId: user.id } }, slug: { not: null } },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: projectInclude,
  });

  return projects.flatMap((project) => {
    const card = serializePortfolioProject(project);
    return card ? [card] : [];
  });
}
