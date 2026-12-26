"use client";
import {
  AudioWaveform,
  ChevronRight,
  Code2,
  FileText,
  Heading,
  Image,
  List,
  ListOrdered,
  ListTodo,
  Minus,
  Pilcrow,
  Puzzle,
  Quote,
  Table,
  Video,
} from "lucide-react";
import React from "react";

const BlockCatalogItem: React.FC<{ name: string; icon: React.ReactNode }> = ({
  name,
  icon,
}) => (
  <div className="group border-fd-border bg-fd-card relative flex cursor-default flex-col items-center justify-center overflow-hidden rounded-xl border p-3 transition-all duration-300 hover:border-purple-200 hover:shadow-xl hover:shadow-purple-500/10 motion-safe:hover:-translate-y-1 dark:hover:border-purple-800">
    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-purple-50/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:to-purple-950/40" />
    <div className="bg-fd-secondary text-fd-muted-foreground relative mb-2 flex h-9 w-9 items-center justify-center rounded-lg transition-all duration-300 group-hover:bg-purple-100 group-hover:text-purple-600 motion-safe:group-hover:scale-110 dark:group-hover:bg-purple-900/40 dark:group-hover:text-purple-300">
      {icon}
    </div>
    <span className="text-fd-muted-foreground group-hover:text-fd-foreground relative text-xs font-medium transition-colors">
      {name}
    </span>
  </div>
);

export const BlockCatalog: React.FC = () => {
  return (
    <section className="from-fd-secondary via-fd-background relative overflow-hidden bg-gradient-to-b to-purple-50/30 py-32 dark:to-purple-950/40">
      {/* Subtle decorative elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 h-96 w-96 rounded-full bg-purple-100/40 blur-3xl dark:bg-purple-950/40" />
        <div className="absolute -bottom-20 -left-20 h-96 w-96 rounded-full bg-amber-100/40 blur-3xl dark:bg-amber-950/40" />
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-purple-50/50 to-blue-50/50 blur-3xl dark:from-purple-950/40 dark:to-blue-950/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-20 text-center">
          <div className="bg-fd-card/50 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-purple-100 text-3xl shadow-sm backdrop-blur-sm dark:border-purple-800">
            🧩
          </div>
          <h2 className="text-fd-foreground mb-6 font-serif text-4xl md:text-6xl">
            逐块构建，创造一切。
          </h2>
          <p className="mx-auto max-w-2xl text-xl leading-relaxed font-light text-stone-600 dark:text-stone-300">
            每一份 BlockNote 文档都是由区块组成的集合，包括标题、列表、
            图片等。你可以使用内置区块、按需定制它们，或者干脆创建全新的区块。
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 md:grid-cols-4 lg:grid-cols-6">
          <BlockCatalogItem
            name="段落"
            icon={<Pilcrow className="h-4 w-4" />}
          />
          <BlockCatalogItem
            name="标题"
            icon={<Heading className="h-4 w-4" />}
          />
          <BlockCatalogItem name="列表" icon={<List className="h-4 w-4" />} />
          <BlockCatalogItem
            name="有序列表"
            icon={<ListOrdered className="h-4 w-4" />}
          />
          <BlockCatalogItem
            name="清单"
            icon={<ListTodo className="h-4 w-4" />}
          />
          <BlockCatalogItem
            name="折叠列表"
            icon={<ChevronRight className="h-4 w-4" />}
          />
          <BlockCatalogItem name="代码" icon={<Code2 className="h-4 w-4" />} />
          <BlockCatalogItem name="引用" icon={<Quote className="h-4 w-4" />} />
          <BlockCatalogItem
            name="分隔线"
            icon={<Minus className="h-4 w-4" />}
          />
          <BlockCatalogItem name="表格" icon={<Table className="h-4 w-4" />} />
          <BlockCatalogItem name="图片" icon={<Image className="h-4 w-4" />} />
          <BlockCatalogItem name="视频" icon={<Video className="h-4 w-4" />} />
          <BlockCatalogItem
            name="音频"
            icon={<AudioWaveform className="h-4 w-4" />}
          />
          <BlockCatalogItem
            name="文件"
            icon={<FileText className="h-4 w-4" />}
          />
          <BlockCatalogItem
            name="自定义区块"
            icon={<Puzzle className="h-4 w-4" />}
          />
        </div>
      </div>
    </section>
  );
};
