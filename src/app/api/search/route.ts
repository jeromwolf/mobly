import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('q') || '';

  if (!query || query.length < 2) {
    return NextResponse.json({ apps: [], screens: [] });
  }

  try {
    // Search apps
    const apps = await prisma.app.findMany({
      where: {
        OR: [
          { name: { contains: query, mode: 'insensitive' } },
          { nameEn: { contains: query, mode: 'insensitive' } },
          { description: { contains: query, mode: 'insensitive' } },
        ],
      },
      include: {
        _count: { select: { screens: true } },
      },
      take: 10,
    });

    // Search screens by app name
    const screens = await prisma.screen.findMany({
      where: {
        app: { name: { contains: query, mode: 'insensitive' } },
      },
      include: {
        app: true,
      },
      take: 20,
    });

    const formattedApps = apps.map((app) => ({
      id: app.id,
      name: app.name,
      name_en: app.nameEn,
      icon_url: app.iconUrl,
      category: app.category,
      platform: app.platform,
      screen_count: app._count.screens,
    }));

    const formattedScreens = screens.map((screen) => ({
      id: screen.id,
      app_id: screen.appId,
      image_url: screen.imageUrl,
      ui_pattern: screen.uiPattern,
      app: screen.app ? {
        id: screen.app.id,
        name: screen.app.name,
        icon_url: screen.app.iconUrl,
        category: screen.app.category,
      } : null,
    }));

    return NextResponse.json({
      apps: formattedApps,
      screens: formattedScreens,
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json({ apps: [], screens: [] }, { status: 500 });
  }
}
