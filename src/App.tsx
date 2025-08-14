import { ButtonMobile } from "@alfalab/core-components/button/mobile";

import { Typography } from "@alfalab/core-components/typography";

import clock from "./assets/clock.png";
import crown from "./assets/crown.png";
import banknoteOff from "./assets/banknote-off.png";
import card2 from "./assets/card2.png";
import { LS, LSKeys } from "./ls";
import { appSt } from "./style.css";
import { Gap } from "@alfalab/core-components/gap";
import { useState } from "react";
import { ThxLayout } from "./thx/ThxLayout.tsx";
import { CircularProgressBar } from "@alfalab/core-components/circular-progress-bar";
import {sendDataToGA} from "./utils/events.ts";

export const App = () => {
  const [thxShow, setThx] = useState(LS.getItem(LSKeys.ShowThx, false));
  const [loading, setLoading] = useState(false);

    const submit = () => {
        setLoading(true);

        sendDataToGA({detailed: "0"}).then(() => {
            setLoading(false);
            LS.setItem(LSKeys.ShowThx, true);
            setThx(true);
        })
    };

  if (thxShow) {
    return <ThxLayout />;
  }

  return (
    <>
      <div className={appSt.container}>
        <div className={appSt.box}>
          <Gap size={4} />
          <img
            src={card2}
            width={200}
            style={{ display: "block", margin: "0 auto" }}
            alt="Картинка Альфа-Смарт"
          />
          <div>
            <Typography.TitleResponsive
              tag="h1"
              view="small"
              font="system"
              weight="bold"
            >
              Выбирайте карту — получайте больше кэшбэка
            </Typography.TitleResponsive>
            <Typography.Text view="primary-small">
              Подскажем, какой картой выгоднее платить за каждую покупку
            </Typography.Text>
          </div>
        </div>
        <Gap size={32} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div
              style={{
                backgroundColor: "#F3F4F5",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
              }}
            >
              <img src={crown} alt="" />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <Typography.Text
                view="primary-medium"
                color="primary"
                weight="bold"
              >
                Максимальный кэшбэк всегда
              </Typography.Text>
              <Typography.Text view="primary-small" color="secondary">
                Сравнивает все ваши карты
              </Typography.Text>
            </div>
          </div>
        </div>
        <Gap size={16} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div
              style={{
                backgroundColor: "#F3F4F5",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
              }}
            >
              <img src={clock} alt="" />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <Typography.Text
                view="primary-medium"
                color="primary"
                weight="bold"
              >
                Экономьте время
              </Typography.Text>
              <Typography.Text view="primary-small" color="secondary">
                Не нужно помнить все акции и категории
              </Typography.Text>
            </div>
          </div>
        </div>
        <Gap size={16} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div
              style={{
                backgroundColor: "#F3F4F5",
                padding: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "8px",
              }}
            >
              <img src={banknoteOff} alt="" />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <Typography.Text
                view="primary-medium"
                color="primary"
                weight="bold"
              >
                Всегда бесплатно
              </Typography.Text>
              <Typography.Text view="primary-small" color="secondary">
                Никаких скрытых комиссий
              </Typography.Text>
            </div>
          </div>
        </div>
        <Gap size={32} />
        <Typography.TitleResponsive
          tag="h1"
          view="small"
          font="system"
          weight="bold"
        >
          Как это работает
        </Typography.TitleResponsive>
        <Gap size={24} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div style={{ width: "48px", height: "48px" }}>
              <CircularProgressBar
                value={35}
                size={48}
                contentColor="primary"
                view="negative"
                title={
                  <Typography.Text
                    view="primary-medium"
                    color="primary"
                    weight="bold"
                  >
                    1
                  </Typography.Text>
                }
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <Typography.Text
                view="primary-medium"
                color="primary"
                weight="bold"
              >
                Подключите карты
              </Typography.Text>
              <Typography.Text view="primary-small" color="secondary">
                Добавьте все свои банковские карты в приложение за 1 минуту
              </Typography.Text>
            </div>
          </div>
        </div>
        <Gap size={16} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div style={{ width: "48px", height: "48px" }}>
              <CircularProgressBar
                value={75}
                size={48}
                contentColor="primary"
                view="negative"
                title={
                  <Typography.Text
                    view="primary-medium"
                    color="primary"
                    weight="bold"
                  >
                    2
                  </Typography.Text>
                }
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <Typography.Text
                view="primary-medium"
                color="primary"
                weight="bold"
              >
                Выберите покупку
              </Typography.Text>
              <Typography.Text view="primary-small" color="secondary">
                Укажите магазин или товар
              </Typography.Text>
            </div>
          </div>
        </div>
        <Gap size={16} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
            <div style={{ width: "48px", height: "48px" }}>
              <CircularProgressBar
                value={100}
                size={48}
                contentColor="primary"
                view="negative"
                title={
                  <Typography.Text
                    view="primary-medium"
                    color="primary"
                    weight="bold"
                  >
                    3
                  </Typography.Text>
                }
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <Typography.Text
                view="primary-medium"
                color="primary"
                weight="bold"
              >
                Получите совет
              </Typography.Text>
              <Typography.Text view="primary-small" color="secondary">
                Система подскажет какой картой платить выгоднее
              </Typography.Text>
            </div>
          </div>
        </div>

        <Gap size={96} />
      </div>

      <div className={appSt.bottomBtn}>
        <ButtonMobile block loading={loading} view="primary" onClick={submit}>
          Подключить карты
        </ButtonMobile>
      </div>
    </>
  );
};
