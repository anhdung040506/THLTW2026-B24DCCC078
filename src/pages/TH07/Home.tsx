import React, { useState, useEffect } from "react";
import { Card, Input, Tag, Row, Col, Pagination } from "antd";
import { posts } from "./data";

export default () => {

  const [keyword, setKeyword] = useState("");
  const [search, setSearch] = useState("");
  const [tag, setTag] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    const t = setTimeout(() => setSearch(keyword), 300);
    return () => clearTimeout(t);
  }, [keyword]);

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase()) &&
    (tag ? p.tags.includes(tag) : true)
  );

  const pageSize = 9;
  const data = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>

      <Input
        placeholder="Tìm kiếm..."
        onChange={e => setKeyword(e.target.value)}
        style={{ marginBottom: 20 }}
      />

      <Row gutter={16}>
        {data.map(p => (
          <Col span={8} key={p.id}>
            <Card cover={<img src={p.image} />}>
              <h3>{p.title}</h3>
              <p>{p.summary}</p>

              {p.tags.map(t => (
                <Tag key={t} onClick={() => setTag(t)}>
                  {t}
                </Tag>
              ))}

            </Card>
          </Col>
        ))}
      </Row>

      <Pagination
        total={filtered.length}
        pageSize={pageSize}
        onChange={setPage}
      />

    </div>
  );
};